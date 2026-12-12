import "server-only";

// Reads the secret key from .env.local (server side only; never sent to the browser).
export function getApiSecretKey(): string | null {
  const key = process.env.API_SECRET_KEY?.trim();
  if (!key || key === "paste-your-key-here") return null;
  return key;
}
