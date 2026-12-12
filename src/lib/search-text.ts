/** Match printed chemistry, plain keyboard input and common TeX subscripts. */
export function searchText(text: string) {
  return text
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/\\(?:mathrm|text|ce|mathit)\b/g, "")
    .replace(/[$^_{}]/g, "")
    .replace(/[−–—]/g, "-")
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function containsTerms(text: string, query: string) {
  const terms = searchText(query);
  if (!terms) return false;
  const normalized = searchText(text);
  return terms.split(" ").every((term) => normalized.includes(term));
}
