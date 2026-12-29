export async function onRequestGet() {
  return Response.json({ ok: true, app: "Addu B2B", message: "API starter is running" });
}
