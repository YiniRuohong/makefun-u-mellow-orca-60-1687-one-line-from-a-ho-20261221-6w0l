export const DEFAULT_MAX = 199;

export function padName(name: string, width = 8): string {
  return `${name}:`.padEnd(width, ".");
}

export function formatChars(length: number, max: number = DEFAULT_MAX): string {
  const left = Math.max(0, max - length);
  return `${length} characters, ${left} left of ${max}`;
}

export function formatBytes(text: string): string {
  return `${Buffer.byteLength(text, "utf8")} bytes utf-8`;
}
