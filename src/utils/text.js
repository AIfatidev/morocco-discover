export function cleanText(value) {
  if (typeof value !== 'string' || !/[ÃÂâ]/.test(value)) return value;

  try {
    const bytes = Uint8Array.from(value, char => char.charCodeAt(0) & 0xff);
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return decoded.includes('�') ? value : decoded;
  } catch {
    return value;
  }
}
