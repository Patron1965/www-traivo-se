import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  company?: string
  email?: string
  phone?: string | null
  message?: string | null
}

const ContactNotification = ({ name, company, email, phone, message }: Props) => (
  <Html lang="sv" dir="ltr">
    <Head />
    <Preview>Nytt meddelande via kontaktformuläret på traivo.se</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#2b2b2b' }}>
      <Container style={{ maxWidth: '560px', padding: '28px 24px' }}>
        <Text style={{ color: '#1f8983', fontWeight: 'bold', fontSize: '20px' }}>Traivo</Text>
        <Heading style={{ fontSize: '24px' }}>Nytt kontaktmeddelande</Heading>
        <Text>Namn: {name || 'Ej angivet'}</Text>
        <Text>Företag: {company || 'Ej angivet'}</Text>
        <Text>E-post: {email || 'Ej angivet'}</Text>
        <Text>Telefon: {phone || 'Ej angivet'}</Text>
        <Text style={{ fontWeight: 'bold' }}>Meddelande</Text>
        <Text style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{message || 'Inget meddelande angivet.'}</Text>
        <Text>Svara på det här mejlet för att kontakta avsändaren.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotification,
  subject: 'Nytt kontaktmeddelande från traivo.se',
  displayName: 'Kontaktformulär – meddelande till Traivo',
  to: 'info@traivo.se',
  previewData: { name: 'Anna Andersson', company: 'Exempelföretaget', email: 'anna@example.com', message: 'Vi vill veta mer om Traivo.' },
} satisfies TemplateEntry