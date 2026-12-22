import { NextRequest, NextResponse } from 'next/server';
import { resolveOwnProtection } from '@/lib/insure/server';
import { verifiedSession } from '@/lib/auth/verified-session';

// GET /api/bff/insure/protection — the Risk Protection surface (C-129), read-only.
// Insure is the System of Protection: it PRESENTS a risk score and DESCRIBES the
// escrow / recovery / beneficiary surfaces. It moves NO Pi — escrow custody is
// hard-gated to tec-payment-service (Invariant #8). Identity is derived from the
// signed session token server-side — NEVER a query param or body (P6). The
// owner is passed to the backend (the Insure read-surface). The protection surfaces
// are Insure's definitional catalog; risk is the user's OWN data → null with no
// session / unreachable backend, never a fabricated sample (C-135 §4). Risk is
// computed by Analytics; Insure never re-derives it.
export async function GET(req: NextRequest) {
  const who = await verifiedSession(req.cookies);
  const { risk, protections, source } = await resolveOwnProtection(who);
  return NextResponse.json(
    { source, risk, protections },
    { headers: { 'Cache-Control': 'private, max-age=60' } },
  );
}
