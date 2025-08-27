import { NextRequest, NextResponse } from "next/server";
function cors(origin: string) {
  return { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
}
export async function OPTIONS(req: NextRequest) {
  const origins = (process.env.CORS_ORIGINS ?? "").split(",").map(s => s.trim()).filter(Boolean);
  const origin = origins.includes(req.headers.get("origin") ?? "") ? (req.headers.get("origin") as string) : "*";
  return new NextResponse(null, { status: 204, headers: cors(origin) });
}
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const payload: Record<string, any> = {};
  for (const [k, v] of formData.entries()) {
    if (payload[k]) payload[k] = Array.isArray(payload[k]) ? [...payload[k], v] : [payload[k], v];
    else payload[k] = v;
  }
  payload._meta = { ip: req.headers.get("x-forwarded-for") ?? undefined, ua: req.headers.get("user-agent") ?? undefined, at: new Date().toISOString() };
  const url = process.env.WEBHOOK_URL;
  let forwarded = false; let forwardStatus: number | undefined = undefined;
  if (url) { try { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); forwarded = true; forwardStatus = r.status; } catch (e) { forwarded = false; } }
  const origins = (process.env.CORS_ORIGINS ?? "").split(",").map(s => s.trim()).filter(Boolean);
  const origin = origins.includes(req.headers.get("origin") ?? "") ? (req.headers.get("origin") as string) : "*";
  return NextResponse.json({ ok: true, forwarded, forwardStatus, message: "Thanks! We’ll be in touch with a short POV and examples." }, { headers: cors(origin) });
}
