import redis from "@/lib/redis";

export async function GET() {
  try {
    await redis.set("test", "working");
    const v = await redis.get("test");
    return Response.json({ ok: true, v });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
