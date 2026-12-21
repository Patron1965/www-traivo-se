import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.25.76'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(200),
  email: z.string().trim().email().min(5).max(254),
  phone: z.string().trim().max(40).nullable().optional(),
  message: z.string().trim().max(5000).nullable().optional(),
}).strict()

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
})

// Public contact form: only validated contact data is accepted. Recipient and
// template are fixed in server code; no private submission data is returned.
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  let body: unknown
  try {
    const text = await req.text()
    if (text.length > 20000) return json({ error: 'Request too large' }, 413)
    body = JSON.parse(text)
  } catch {
    return json({ error: 'Invalid JSON' }, 400)
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) return json({ error: 'Invalid contact details', fields: parsed.error.flatten().fieldErrors }, 400)

  try {
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { data, error } = await client.from('contact_submissions').insert(parsed.data).select('id').single()
    if (error || !data) return json({ error: 'Could not save contact message' }, 500)

    // A failed notification must not discard a stored enquiry or encourage a
    // duplicate submission. Suppression is never bypassed or retried.
    let emailSent = false
    try {
      const result = await sendTemplateEmail('contact-notification', 'info@traivo.se', {
        templateData: parsed.data,
        replyTo: parsed.data.email,
        idempotencyKey: `contact-notification-${data.id}`,
      })
      emailSent = result.sent
      if (!result.sent) console.warn('Contact notification not sent:', result.reason)
    } catch {
      console.error('Contact notification failed; submission is saved')
    }
    return json({ saved: true, emailSent })
  } catch {
    return json({ error: 'Could not save contact message' }, 500)
  }
})