export type ContactFields = { name: string; email: string; message: string };

/** Build a local email draft; this function never sends a message. */
export function contactMailto(fields: ContactFields): string | null {
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();
  if (!name || !email || !message) return null;
  const subject = encodeURIComponent('Contato pelo site De Paula Systems');
  const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);
  return `mailto:depaula.systems@gmail.com?subject=${subject}&body=${body}`;
}
