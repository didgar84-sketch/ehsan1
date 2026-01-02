export function getBaseUrl() {
  const env =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  if (env) return env.replace(/\/$/, "");
  return "http://localhost:3000";
}
