// Opening a mailto URI prepares a message in the visitor's mail application.
// It never constitutes delivery by this website.
export function emailDraftHref(recipient: string, subject: string, body: string) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject.replace(/[\r\n]/g, ' '))}&body=${encodeURIComponent(body)}`;
}
