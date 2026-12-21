// Demo booking endpoint. Replace the body with a real integration
// (email / Google Sheet / CRM / Zalo OA) when the backend is available.
type Payload = { name?: string; phone?: string; date?: string; interest?: string; note?: string; website?: string };

const phoneRe = /^(0|\+84)\d{9}$/;

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: true }); // honeypot
  const name = body.name?.trim() ?? "";
  const phone = (body.phone ?? "").replace(/[\s.-]/g, "");
  if (name.length < 2 || !phoneRe.test(phone)) {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }
  console.log("[booking]", { name, phone, date: body.date, interest: body.interest, note: body.note?.slice(0, 500) });
  return Response.json({ ok: true });
}
