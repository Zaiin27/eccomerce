import type { OptionGroup } from "@/db/schema";

export function resolveUnitPrice(
  basePrice: number,
  options: OptionGroup[],
  variant?: string,
): number | null {
  if (options.length === 0) return variant ? null : basePrice;

  const selections = variant
    ? variant.split(" · ")
    : options.map((group) => group.choices[0]?.name ?? "");
  if (selections.length !== options.length) return null;

  let total = basePrice;
  for (const [index, group] of options.entries()) {
    const choice = group.choices.find((item) => item.name === selections[index]);
    if (!choice) return null;
    total += choice.priceDelta;
  }
  return Number.isSafeInteger(total) && total >= 0 ? total : null;
}