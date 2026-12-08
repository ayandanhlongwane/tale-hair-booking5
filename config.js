// ============================================================
//  EDIT THIS FILE to set up your booking site.
//  Save it on GitHub (pencil icon) and the site updates in a minute.
// ============================================================
window.CONFIG = {
  business: "Tale's Hair",
  logo: "assets/logo.png",   // replace assets/logo.png with your own logo file (transparent PNG works best)
  // Looping background video on the client pages (muted). Leave "" for the plain background.
  bgVideo: "assets/bg.mp4",
  bgPoster: "assets/bg.jpg",   // shown while loading, and for people who prefer less motion
  tagline: "Braids, twists and curls, booked in a minute",
  address: "Add your address, Lusaka",

  // Your WhatsApp number WITH country code, digits only (no +, spaces or 0 at the start).
  // Example for Zambia: 260971234567. Leave "" to run in demo mode.
  whatsapp: "260771522386",
  countryCode: "260",      // used to fix clients' numbers that start with 0
  currency: "K",

  // Shared availability (hides booked times from clients). Optional.
  // Put your GitHub repository as "username/repo-name" once your site is on GitHub Pages.
  // The repository must be public. Leave repo "" to switch this off.
  github: { repo: "", branch: "main", file: "busy.json" },

  // Booking server (Netlify Functions). "/api" saves bookings the moment they're made and shows them
  // in your calendar automatically. Leave "" if you are not hosting on Netlify.
  api: "/api",

  slotMinutes: 30,         // gap between start times offered
  leadHours: 3,            // clients must book at least this many hours ahead
  maxDaysAhead: 30,        // how far ahead clients can book

  // Opening hours by weekday: 0 = Sunday ... 6 = Saturday. Use null for closed.
  hours: {
    0: null,
    1: ["09:00", "17:00"],
    2: ["09:00", "17:00"],
    3: ["09:00", "17:00"],
    4: ["09:00", "17:00"],
    5: ["09:00", "17:00"],
    6: ["08:00", "15:00"]
  },

  // Days off, format "YYYY-MM-DD"
  closedDates: [],

  // type: "labour" (Labour only) or "hair" (Hair inclusive).
  // mins = how long the style takes. These times are ESTIMATES, so change them to match your real timings.
  services: [
    // ---- Labour only ----
    { id: "kn-l", type: "labour", name: "Knotless braids (normal length)", mins: 240, price: 180 },
    { id: "kb-l", type: "labour", name: "Knotless braids (bum length)", mins: 300, price: 250 },
    { id: "nt-l", type: "labour", name: "Natural twist", mins: 120, price: 120 },
    { id: "fs-l", type: "labour", name: "Faux locs / butter locs (shoulder)", mins: 240, price: 180 },
    { id: "fb-l", type: "labour", name: "Faux locs / butter locs (back length)", mins: 300, price: 250 },
    { id: "fm-l", type: "labour", name: "Faux locs / butter locs (bum length)", mins: 360, price: 350 },
    { id: "pt-l", type: "labour", name: "Passion twist", mins: 240, price: 180 },
    { id: "bm-l", type: "labour", name: "Bone straight (medium)", mins: 180, price: 250 },
    { id: "bs-l", type: "labour", name: "Bone straight (small)", mins: 240, price: 350 },
    { id: "cr-l", type: "labour", name: "Crotchet", mins: 150, price: 150 },
    // ---- Hair inclusive ----
    { id: "kn-h", type: "hair", name: "Knotless braids (normal length)", mins: 240, price: 350 },
    { id: "kb-h", type: "hair", name: "Knotless braids (bum length)", mins: 300, price: 400 },
    { id: "fs-h", type: "hair", name: "Faux locs / butter locs (shoulder)", mins: 240, price: 450 },
    { id: "fb-h", type: "hair", name: "Faux locs / butter locs (back length)", mins: 300, price: 600 },
    { id: "fm-h", type: "hair", name: "Faux locs / butter locs (bum length)", mins: 360, price: 800 },
    { id: "pt-h", type: "hair", name: "Passion twist", mins: 240, price: 400 },
    { id: "bm-h", type: "hair", name: "Bone straight (medium)", mins: 180, price: 500 },
    { id: "bs-h", type: "hair", name: "Bone straight (small)", mins: 240, price: 650 },
    { id: "bo-h", type: "hair", name: "Boho braids", mins: 300, price: 400 },
    { id: "ic-h", type: "hair", name: "Italian curls", mins: 180, price: 350 },
    { id: "sb-h", type: "hair", name: "Bob Spanish curls", mins: 150, price: 350 },
    { id: "sc-h", type: "hair", name: "Spanish curls", mins: 180, price: 450 }
  ],

  // Shown on the home page and the booking page.
  notices: [
    "Appointments are encouraged.",
    "A deposit may be required to secure your booking.",
    "Prices are subject to change depending on length and hair specifications.",
    "Please confirm hair availability before booking."
  ]
};
