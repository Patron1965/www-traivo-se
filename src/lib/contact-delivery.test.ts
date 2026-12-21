import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { z } from 'zod';
import { describe, expect, it, vi } from 'vitest';

const payload = { name: 'Testperson', company: 'Testföretag', email: 'visitor@example.com', message: 'En förfrågan' };

function setup(options: { saveError?: boolean; sendError?: boolean; suppressed?: boolean } = {}) {
  let handler: (req: Request) => Promise<Response>;
  const insert = vi.fn(() => ({ select: () => ({ single: async () => ({ data: options.saveError ? null : { id: 'submission-123' }, error: options.saveError ? new Error('save failed') : null }) }) }));
  const send = vi.fn(async () => {
    if (options.sendError) throw new Error('send failed');
    return options.suppressed ? { sent: false, reason: 'recipient_suppressed' } : { sent: true };
  });
  const source = readFileSync('supabase/functions/submit-contact/index.ts', 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  runInNewContext(code, {
    exports: {}, Request, Response, console: { error: vi.fn(), warn: vi.fn() },
    Deno: { env: { get: () => 'test-only' }, serve: (fn: typeof handler) => { handler = fn; } },
    require: (id: string) => id.includes('zod') ? { z } : id.includes('send-email') ? { sendTemplateEmail: send } : id.endsWith('/cors') ? { corsHeaders: { 'Access-Control-Allow-Origin': '*' } } : { createClient: () => ({ from: () => ({ insert }) }) },
  });
  return { insert, send, submit: (body: unknown) => handler!(new Request('https://app.test/submit-contact', { method: 'POST', body: JSON.stringify(body) })) };
}

describe('contact form delivery', () => {
  it('stores the enquiry and emails only info@traivo.se, with reply-to and event-based deduplication', async () => {
    const { insert, send, submit } = setup();
    const response = await submit(payload);
    expect(await response.json()).toEqual({ saved: true, emailSent: true });
    expect(insert).toHaveBeenCalledWith(payload);
    expect(send).toHaveBeenCalledWith('contact-notification', 'info@traivo.se', { templateData: payload, replyTo: payload.email, idempotencyKey: 'contact-notification-submission-123' });
  });
  it('rejects an arbitrary recipient before storage or email', async () => {
    const { insert, send, submit } = setup();
    expect((await submit({ ...payload, to: 'other@example.com' })).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });
  it.each([{ name: 'X' }, { email: 'bad' }, { message: 'x'.repeat(5001) }])('rejects invalid contact fields: %j', async (invalid) => {
    const { insert, send, submit } = setup();
    expect((await submit({ ...payload, ...invalid })).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });
  it('does not email when storage fails', async () => {
    const { send, submit } = setup({ saveError: true });
    expect((await submit(payload)).status).toBe(500);
    expect(send).not.toHaveBeenCalled();
  });
  it.each([{ sendError: true }, { suppressed: true }])('keeps a saved enquiry on delivery failure without retrying: %j', async (options) => {
    const { send, submit } = setup(options);
    expect(await (await submit(payload)).json()).toEqual({ saved: true, emailSent: false });
    expect(send).toHaveBeenCalledOnce();
  });
});