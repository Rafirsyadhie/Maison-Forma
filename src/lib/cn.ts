/** Joins class names, skipping falsy values. Components only take layout classes from callers, so no merge step is needed. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}
