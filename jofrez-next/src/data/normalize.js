export function normalize(text) {
  return text.toLowerCase().replace(/['’]/g, '').replace(/&/g, ' and ')
    .replace(/\bw\//g, 'with ').replace(/[^a-z0-9]+/g, ' ').trim()
}
