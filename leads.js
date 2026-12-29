export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ error: "D1 database binding missing" }, { status: 500 });
  const { results } = await env.DB.prepare(
    "SELECT id, category, city, requirement, status, created_at FROM leads ORDER BY id DESC LIMIT 100"
  ).all();
  // Public endpoint intentionally returns no customer name, phone, or email.
  return Response.json({ leads: results });
}
