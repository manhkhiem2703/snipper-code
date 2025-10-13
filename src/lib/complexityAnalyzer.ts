export function analyzeComplexity(code: string, language: string): string {
  // chuẩn hóa
  const lower = code.toLowerCase();

  // Regex rất cơ bản
  const loops = (lower.match(/\bfor\b|\bwhile\b/g) || []).length;
  const recursion = (lower.match(/function.*\(.*\).*{[^}]*\b\w+\(.*\)/g) || []).length;
  const divide = (lower.match(/\/2|\/\s*\w+|mid/g) || []).length;

  if (divide > 0 && recursion > 0) return "O(log n)";
  if (recursion > 0 && loops > 0) return "O(n log n)";
  if (recursion > 1) return "O(2^n)";
  if (loops >= 2) return "O(n²)";
  if (loops === 1) return "O(n)";
  return "O(1)";
}
