/** Demo unless DEMO_MODE is exactly "false", so a missing setting can never look live. */
export const isDemo = process.env.DEMO_MODE !== "false";

/** On Vercel the address is picked up automatically unless NEXT_PUBLIC_SITE_URL is set. */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");
