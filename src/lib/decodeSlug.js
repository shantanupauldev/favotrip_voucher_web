export function decodeSlug(slug) {
  if (!slug) return "";

  let decoded = decodeURIComponent(slug);

  decoded = decoded
    .replace(/-/g, " ")     
    .replace(/\|/g, " | ")  
    .replace(/\+/g, " + ");

  return decoded.replace(/\s+/g, " ").trim();
}
