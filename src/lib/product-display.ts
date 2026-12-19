const SPEC_SEPARATOR = "||";
const FLAG_PATTERN = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;

export function shortProductName(name: string): string {
  const cleaned = name.replace(FLAG_PATTERN, "").replace(/\s+/g, " ").trim();
  const parts = cleaned
    .split(SPEC_SEPARATOR)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length < 2) return cleaned;

  const [base, ...specs] = parts;
  const model = base.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const wanted = ["i7", "i5", "i9", "16gb", "256gb", "512gb", "1tb"];
  const picked = specs
    .map((spec) => spec.replace(/\s+/g, " "))
    .filter((spec) => wanted.some((token) => spec.toLowerCase().includes(token)))
    .slice(0, 3)
    .map((spec) => {
      const lower = spec.toLowerCase();
      if (lower.startsWith("intel core ")) return spec.slice("intel core ".length);
      if (lower.startsWith("intel ")) return spec.slice("intel ".length);
      if (lower === "16gb ram") return "16GB";
      if (lower === "256gb ssd") return "256GB";
      if (lower === "512gb ssd") return "512GB";
      return spec;
    });

  return [model, ...picked].filter(Boolean).join(" · ");
}

export function cleanProductName(name: string): string {
  return name.replace(FLAG_PATTERN, "").replace(/\s+/g, " ").trim();
}
