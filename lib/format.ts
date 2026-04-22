export function formatPan(pan: string, grouping: number[]): string {
  const parts: string[] = [];
  let offset = 0;
  for (const size of grouping) {
    if (offset >= pan.length) break;
    parts.push(pan.substring(offset, offset + size));
    offset += size;
  }
  if (offset < pan.length) parts.push(pan.substring(offset));
  return parts.join(' ');
}

export const DEFAULT_GROUPING_16 = [4, 4, 4, 4];
