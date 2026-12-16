// Positional template variables ({{1}}, {{2}} …) — shared by the admin forms (client) and server actions.
export function bodyVars(text: string): number[] {
  const nums = [...text.matchAll(/\{\{\s*(\d+)\s*\}\}/g)].map((m) => Number(m[1]));
  return [...new Set(nums)].sort((a, b) => a - b);
}

// Meta rejects templates whose variables skip a number or sit at the very start or end of the text.
export function varsProblem(text: string): string | null {
  const vars = bodyVars(text);
  if (!vars.length) return null;
  if (vars.some((n, i) => n !== i + 1)) return "Variables must be numbered in order: {{1}}, {{2}}, {{3}} …";
  const t = text.trim();
  if (/^\{\{\s*\d+\s*\}\}/.test(t) || /\{\{\s*\d+\s*\}\}$/.test(t)) return "The message can't start or end with a variable. Add some text before and after it.";
  return null;
}
