/** The rules for the forms. The page and the server both use them. */
export const isName = (v: string) => v.trim().length > 0;
export const isPhone = (v: string) =>
  /^[\d\s().+-]+$/.test(v.trim()) && /^1?\d{10}$/.test(v.replace(/\D/g, ""));
export const isAddress = (v: string) => v.trim().length >= 5;
