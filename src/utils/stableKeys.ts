/** Explicit IDs are namespaced separately from semantic fallbacks. */
export function identityKey(id: string | undefined, fallback: string): string {
  return JSON.stringify(id === undefined ? ['fallback', fallback] : ['id', id]);
}

/** Preserve identity across reordering; duplicates receive an occurrence suffix. */
export function stableKeys<T>(items: readonly T[], identify: (item: T) => string): string[] {
  const occurrences = new Map<string, number>();
  return items.map(item => {
    const identity = identify(item);
    const occurrence = occurrences.get(identity) ?? 0;
    occurrences.set(identity, occurrence + 1);
    return JSON.stringify([identity, occurrence]);
  });
}

export function mapWithStableKeys<T, R>(
  items: readonly T[], identify: (item: T) => string,
  render: (item: T, index: number, key: string) => R,
): R[] {
  const keys = stableKeys(items, identify);
  return items.map((item, index) => render(item, index, keys[index]));
}
