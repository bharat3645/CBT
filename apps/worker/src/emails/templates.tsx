import * as React from 'react';
import { Html, Head, Body, Container, Heading, Text, Button, Hr, Preview } from '@react-email/components';
import { render } from '@react-email/render';
import { ENQUIRY_NOTIFICATION_TYPE } from '@cbt/contracts/enquiries';

interface BaseProps { title: string; body: string; ctaUrl?: string; ctaLabel?: string; footnote?: string }

const RANK_FOOTNOTE = 'Institute mock rank: not an official entrance exam rank. You can change notification preferences in the app.';

export function NotificationEmail({ title, body, ctaUrl, ctaLabel, footnote = RANK_FOOTNOTE }: BaseProps) {
  return (
    <Html>
      <Head />
      <Preview>{title}</Preview>
      <Body style={{ fontFamily: 'Arial, sans-serif', background: '#f1e7cf', color: '#3b281f', padding: 24 }}>
        <Container style={{ background: '#fbf6ea', padding: 24, borderRadius: 8, maxWidth: 520, borderTop: '4px solid #7a4a39' }}>
          {/* Text wordmark: many mail clients strip SVG, so the logo stays text with a caramel rule. */}
          <Text style={{ margin: '0 0 16px', paddingBottom: 10, borderBottom: '2px solid #b0821a', fontSize: 16, fontWeight: 'bold', color: '#3b281f', letterSpacing: '-0.2px' }}>sankaalp</Text>
          <Heading as="h2" style={{ margin: '0 0 12px', color: '#3b281f' }}>{title}</Heading>
          <Text style={{ fontSize: 15, lineHeight: '22px', whiteSpace: 'pre-line' }}>{body}</Text>
          {ctaUrl ? <Button href={ctaUrl} style={{ background: '#9a5f4a', color: '#fff', padding: '10px 18px', borderRadius: 6 }}>{ctaLabel ?? 'Open'}</Button> : null}
          <Hr style={{ borderColor: '#dccaa6' }} />
          <Text style={{ fontSize: 12, color: '#6b5143' }}>{footnote}</Text>
        </Container>
      </Body>
    </Html>
  );
}

const APP_URL = process.env.WEB_ORIGIN ?? 'http://localhost:3000';

/** Default `render` for NotifyDeps. */
export async function renderEmail(n: { type: string; title: string; body: string; data: Record<string, unknown> }) {
  const attemptId = typeof n.data.attemptId === 'string' ? n.data.attemptId : null;
  const isEnquiry = n.type === ENQUIRY_NOTIFICATION_TYPE;
  const ctaUrl = isEnquiry ? `${APP_URL}/superadmin/enquiries` : attemptId && n.type.startsWith('result_') ? `${APP_URL}/results/${attemptId}` : undefined;
  const el = <NotificationEmail title={n.title} body={n.body} ctaUrl={ctaUrl} ctaLabel={isEnquiry ? 'Open enquiries' : 'View result'}
    footnote={isEnquiry ? 'Sent from the contact form on the Sankaalp website.' : undefined} />;
  return {
    subject: n.title,
    html: await render(el),
    text: await render(el, { plainText: true }),
  };
}
