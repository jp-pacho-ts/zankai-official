import { Fragment } from 'react';

type S = { email: string; phone: string; messenger: string | null; viber: string; whatsapp: string | null };

/* Email, phone and chat links from Site settings. Empty values are left out. */
export const contactLinks = (s: S) =>
  ([
    [s.email && 'mailto:' + s.email, s.email],
    [s.phone && 'tel:' + s.phone.replace(/[^\d+]/g, ''), s.phone],
    [s.messenger, 'Messenger'],
    [s.viber, 'Viber'],
    [s.whatsapp, 'WhatsApp'],
  ] as const).filter(([href]) => href) as [string, string][];

/* Renders the links as plain <a> tags; `roll` adds the rolling label used in the inner-page footers. */
export default function ContactLinks({ s, roll, br }: { s: S; roll?: boolean; br?: boolean }) {
  return contactLinks(s).map(([href, label]) => (
    <Fragment key={href}>
      {br && <br />}
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" data-roll={roll || undefined}>{label}</a>
    </Fragment>
  ));
}
