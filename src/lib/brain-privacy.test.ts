import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { z } from "zod";
import { describe, expect, it, vi } from "vitest";

// Exercise the actual edge handlers with service calls replaced, never the live backend.
function loadHandler(name: string, fetchMock: typeof fetch) {
  let handler: (req: Request) => Promise<Response>;
  const storage = vi.fn(() => { throw new Error("Visitor content must not be stored"); });
  const env = vi.fn((key: string) => key === "SUPABASE_SERVICE_ROLE_KEY" ? undefined : "test-only");
  const client = { auth: { getUser: async () => ({ data: { user: { id: "visitor" } }, error: null }) }, from: storage };
  const source = readFileSync(`supabase/functions/${name}/index.ts`, "utf8");
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const serve = (fn: typeof handler) => { handler = fn; };
  runInNewContext(code, {
    exports: {},
    require: (id: string) => id.includes("zod") ? { z } : id.includes("supabase-js") ? { createClient: () => client } : { serve },
    Deno: { env: { get: env }, serve },
    fetch: fetchMock, Request, Response, URL, console, TextDecoder,
  });
  return { handler: handler!, storage, env };
}

describe("anonymous Brain content is not persisted", () => {
  it("streams a conversation without saving it, even when an old client sends a conversation ID", async () => {
    const reply = 'data: {"choices":[{"delta":{"content":"Ert befintliga system kan vara kvar."}}]}\n\ndata: [DONE]\n\n';
    const fetchMock = vi.fn(async () => new Response(reply));
    const { handler, storage, env } = loadHandler("brain", fetchMock);
    const response = await handler(new Request("https://app.test/brain", {
      method: "POST", body: JSON.stringify({ language: "sv", messages: [{ role: "user", content: "Vi har ett äldre system" }], conversationId: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa" }),
    }));
    expect(response.status).toBe(200);
    expect(await response.text()).toBe(reply);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(storage).not.toHaveBeenCalled();
    expect(env).not.toHaveBeenCalledWith("SUPABASE_SERVICE_ROLE_KEY");
  });

  it("returns the visitor's own mapped objects and route without saving the request or result", async () => {
    const fetchMock = vi.fn(async (url: string, options?: RequestInit) => {
      if (url.includes("geocode")) {
        const address = new URL(url).searchParams.get("address");
        return Response.json({ status: "OK", results: [{ formatted_address: address, geometry: { location: { lat: 59.6, lng: 16.5 } } }] });
      }
      const optimized = JSON.parse(options!.body as string).optimizeWaypointOrder;
      return Response.json({ routes: [{ distanceMeters: optimized ? 1000 : 1500, duration: "600s", optimizedIntermediateWaypointIndex: [0], polyline: { encodedPolyline: "abc" } }] });
    });
    const { handler, storage, env } = loadHandler("brain-route", fetchMock as typeof fetch);
    const response = await handler(new Request("https://app.test/brain-route", {
      method: "POST", headers: { Authorization: "Bearer test-only" },
      body: JSON.stringify({ objects: [{ name: "Depå", address: "Gatan 1" }, { name: "Objekt", address: "Gatan 2" }] }),
    }));
    expect(response.status).toBe(200);
    const result = await response.json();
    expect(result.start.name).toBe("Depå");
    expect(result.points[0].name).toBe("Objekt");
    expect(result.route.suggested.distanceMeters).toBe(1000);
    expect(result.route.own.distanceMeters).toBe(1500);
    expect(storage).not.toHaveBeenCalled();
    expect(env).not.toHaveBeenCalledWith("SUPABASE_SERVICE_ROLE_KEY");
  });
});