export function estimateComplexity(code: string): string {
  const lower = code.toLowerCase();

  // heuristic đơn giản
  if (/(for|while|map|reduce).*(for|while|map|reduce)/.test(lower)) return "O(n^2)";
  if (/(for|while|map|reduce)/.test(lower)) return "O(n)";
  if (/recurs/i.test(lower)) return "O(n log n)";
  if (/o\([\w\s\^\+\*\/]+\)/.test(lower)) return code.match(/O\([\w\s\^\+\*\/]+\)/)?.[0] || "Unknown";

  return "Unknown";
}
