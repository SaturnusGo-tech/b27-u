export function replaceAt(
  items: readonly string[],
  index: number,
  value: string,
): string[] {
  return items.map((item, itemIndex) =>
    itemIndex === index ? value : item,
  );
}

export function removeAt(items: readonly string[], index: number): string[] {
  return items.filter((_, itemIndex) => itemIndex !== index);
}
