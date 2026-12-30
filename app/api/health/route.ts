import { apiOk } from "@/lib/api-response";

/**
 * Health check endpoint.
 *
 * Verifies the backend API layer builds and auto-deploys cleanly on Vercel.
 * Stateless and serverless-compatible — no manual server configuration required.
 */
export async function GET() {
  return apiOk({ status: "ok", timestamp: new Date().toISOString() });
}
