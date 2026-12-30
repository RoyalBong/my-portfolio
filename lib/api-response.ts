/**
 * Shared API helpers for consistent JSON success/error responses and safe
 * input sanitization across Next.js Route Handlers.
 */

export type JsonBody = Record<string, unknown>;

/** Standard success envelope returned by every API route. */
export function apiOk(body: JsonBody = {}, status = 200) {
  return Response.json({ ok: true, ...body }, { status });
}

/** Standard error envelope returned by every API route. */
export function apiError(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

/** Coerce an unknown value to a trimmed string, or null when absent/invalid. */
export function cleanString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Basic email format check. */
export function isValidEmail(value: string | null): value is string {
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
