/**
 * Assemble the public contact mailbox in the browser after a user action.
 * Parts stay split so SSR HTML never contains the full address as one string.
 */
const LOCAL_CODES = [97, 98, 100, 117, 104] as const;
const DOMAIN_CODES = [105, 116, 98, 46, 97, 99, 46, 105, 100] as const;
const AT_CODE = 64;

function decode(codes: readonly number[]): string {
  return String.fromCharCode(...codes);
}

export function assembleContactEmail(): string {
  return `${decode(LOCAL_CODES)}${String.fromCharCode(AT_CODE)}${decode(DOMAIN_CODES)}`;
}

export function assembleMailtoHref(options?: {
  subject?: string;
  body?: string;
}): string {
  const address = assembleContactEmail();
  if (!options?.subject && !options?.body) {
    return ["mail", "to:", address].join("");
  }
  const parts: string[] = [];
  if (options.subject) {
    parts.push(`subject=${encodeURIComponent(options.subject)}`);
  }
  if (options.body) {
    parts.push(`body=${encodeURIComponent(options.body)}`);
  }
  return ["mail", "to:", address, "?", parts.join("&")].join("");
}
