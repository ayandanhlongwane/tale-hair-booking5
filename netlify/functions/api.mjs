// Booking API for Tale's Hair (Netlify Functions + Netlify Blobs).
//
//   POST   /api/book            public   a client requests a booking
//   GET    /api/busy            public   booked times only (no names)
//   GET    /api/bookings        admin    every booking
//   PUT    /api/bookings/:id    admin    add or update a booking (confirm, cancel, reschedule, block time)
//   DELETE /api/bookings/:id    admin    remove a booking
//
// "admin" calls must send the header  x-admin-key  matching the ADMIN_KEY environment variable.
// Optional: set NTFY_TOPIC to get a free push notification on your phone (ntfy app) for each new request.
import { getStore } from "@netlify/blobs";

const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const bookings = () => getStore({ name: "bookings", consistency: "strong" });
const busy = () => getStore({ name: "busy", consistency: "strong" });

const STATUSES = ["pending", "confirmed", "done", "cancelled", "blocked"];
const LIVE = ["pending", "confirmed", "blocked"];
const okDate = d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d + "T00:00:00Z"));
const okTime = t => typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const okId = id => typeof id === "string" && /^[A-Za-z0-9]{4,32}$/.test(id);
const mins = t => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
const busyKey = b => `${b.d}_${b.t.replace(":", "")}_${b.dur}_${b.id}`;
const parseKey = k => { const [d, t, dur, id] = k.split("_"); return { d, t: t.slice(0, 2) + ":" + t.slice(2), dur: +dur, id }; };
const dayOffset = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

function clean(b, id) {
  return {
    id,
    n: String(b.n || "").trim().slice(0, 80),
    p: String(b.p || "").replace(/\D/g, "").slice(0, 15),
    sn: String(b.sn || "").trim().slice(0, 120),
    d: b.d, t: b.t,
    dur: Math.round(Number(b.dur)),
    price: Math.max(0, Math.round(Number(b.price) || 0)),
    note: String(b.note || "").trim().slice(0, 500),
    st: b.st,
  };
}
function valid(b) {
  return okDate(b.d) && okTime(b.t) && Number.isFinite(b.dur) && b.dur >= 15 && b.dur <= 720 && b.n.length > 0 && STATUSES.includes(b.st);
}
function isAdmin(req) {
  const key = process.env.ADMIN_KEY || "";
  return key.length > 0 && req.headers.get("x-admin-key") === key;
}
async function clashes(b, ignoreId) {
  const { blobs } = await busy().list({ prefix: b.d + "_" });
  const s = mins(b.t), e = s + b.dur;
  return blobs.map(x => parseKey(x.key)).some(o => o.id !== ignoreId && s < mins(o.t) + o.dur && mins(o.t) < e);
}
async function notify(b) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;
  try {
    await fetch("https://ntfy.sh/" + encodeURIComponent(topic), {
      method: "POST",
      headers: { Title: "New booking request", Tags: "scissors" },
      body: `${b.n} - ${b.sn}\n${b.d} at ${b.t}\nPhone +${b.p}`,
    });
  } catch (e) { /* notifications are optional */ }
}

export default async (req) => {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const route = parts[0] || "";
  const method = req.method;

  try {
    if (route === "book" && method === "POST") {
      let body; try { body = await req.json(); } catch { return J({ error: "Bad request" }, 400); }
      if (body && body.hp) return J({ ok: true });                       // spam trap
      const id = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
      const b = clean({ ...body, st: "pending" }, id);
      if (!valid(b) || b.p.length < 9) return J({ error: "Invalid booking" }, 400);
      if (b.d < dayOffset(-1) || b.d > dayOffset(180)) return J({ error: "Date out of range" }, 400);
      if (await clashes(b)) return J({ error: "Time taken" }, 409);
      await bookings().setJSON(id, b);
      await busy().set(busyKey(b), "1");
      await notify(b);
      return J({ ok: true, id });
    }

    if (route === "busy" && method === "GET") {
      const { blobs } = await busy().list();
      const from = dayOffset(-1);
      return J(blobs.map(x => parseKey(x.key)).filter(o => o.d >= from).map(({ d, t, dur }) => ({ d, t, dur })));
    }

    if (route === "bookings") {
      if (!process.env.ADMIN_KEY) return J({ error: "ADMIN_KEY is not set on the server" }, 503);
      if (!isAdmin(req)) return J({ error: "Unauthorized" }, 401);

      if (parts.length === 1 && method === "GET") {
        const { blobs } = await bookings().list();
        const all = await Promise.all(blobs.map(x => bookings().get(x.key, { type: "json" })));
        return J(all.filter(Boolean));
      }
      const id = parts[1];
      if (parts.length === 2 && okId(id)) {
        const existing = await bookings().get(id, { type: "json" });
        if (method === "PUT") {
          let body; try { body = await req.json(); } catch { return J({ error: "Bad request" }, 400); }
          const b = clean(body, id);
          if (!valid(b)) return J({ error: "Invalid booking" }, 400);
          if (existing) await busy().delete(busyKey(existing));
          await bookings().setJSON(id, b);
          if (LIVE.includes(b.st)) await busy().set(busyKey(b), "1");
          return J({ ok: true });
        }
        if (method === "DELETE") {
          if (existing) await busy().delete(busyKey(existing));
          await bookings().delete(id);
          return J({ ok: true });
        }
      }
    }
    return J({ error: "Not found" }, 404);
  } catch (e) {
    return J({ error: "Server error" }, 500);
  }
};

export const config = { path: "/api/*" };
