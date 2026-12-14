export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/** Strip separators, +91/091/0091 prefixes and an STD leading zero, leaving the 10-digit number. */
export function normalizeIndianMobile(raw: string): string {
  let n = raw.replace(/[\s\-.()+]/g, "");
  if (n.startsWith("0091")) n = n.slice(4);
  else if (n.startsWith("091")) n = n.slice(3);
  else if (n.startsWith("91") && n.length > 10) n = n.slice(2);
  if (n.startsWith("0") && n.length === 11) n = n.slice(1);
  return n;
}

export function isIndianMobile(raw: string): boolean {
  return INDIAN_MOBILE_REGEX.test(normalizeIndianMobile(raw));
}
