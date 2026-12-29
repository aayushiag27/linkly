export function normalizeUrl(input) {
  const text = input.trim();
  if (!text) throw new Error('Paste a link first.');
  if (/\s/.test(text)) throw new Error('Links can’t contain spaces.');
  let url;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    throw new Error('That isn’t a valid link. Try https://example.com/page');
  }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only http and https links work.');
  if (!url.hostname.includes('.')) throw new Error('Add a full domain, like example.com');
  return url.href;
}
