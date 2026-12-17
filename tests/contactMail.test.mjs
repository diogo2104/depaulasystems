import test from 'node:test';
import assert from 'node:assert/strict';
import { contactMailto } from '../src/app/lib/contactMail.ts';
const fields = { name: '  Ana  ', email: ' ana@example.org ', message: ' Olá & orçamento? ' };

test('builds a draft with a fixed recipient, trimmed values and encoded accents', () => {
  const url = new URL(contactMailto(fields));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, 'depaula.systems@gmail.com');
  assert.equal(url.searchParams.get('subject'), 'Contato pelo site De Paula Systems');
  assert.equal(url.searchParams.get('body'), 'Nome: Ana\nE-mail: ana@example.org\n\nOlá & orçamento?');
});
test('rejects whitespace-only fields', () => {
  for (const key of Object.keys(fields)) assert.equal(contactMailto({...fields, [key]: ' \t\n '}), null);
});
test('does not turn message punctuation into new mailto parameters', () => {
  const url = new URL(contactMailto({...fields, message: 'Teste&bcc=other@example.org?subject=alterado'}));
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.ok(url.searchParams.get('body').endsWith('Teste&bcc=other@example.org?subject=alterado'));
});
