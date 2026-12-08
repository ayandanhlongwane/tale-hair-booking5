# Tale's Hair booking site

A booking website for a hairstylist. Clients pick a style, a date and a time. The booking is saved straight away, appears in your calendar automatically, and WhatsApp opens so they can message you too.

Hosted on **Netlify** (free). The booking server is a single Netlify Function, so there is nothing else to sign up for.

## How it works

1. A client opens your link, picks a tier (Labour only or Hair inclusive), a style, a date and a time, and enters their name and WhatsApp number.
2. They tap **Send request**. The booking is **saved on your server immediately** as *Pending*, and that time disappears for everyone else.
3. WhatsApp opens with a short message to your number. If they tap Send you get the usual message. Even if they don't, the booking is already in your calendar.
4. Your calendar (`/#admin`) shows the booking by itself, with a notification banner while the app is open. Open it, tap **Confirm and message client**, and WhatsApp opens with a confirmation ready to send.

If the server is ever unreachable, the site falls back to the old method: the WhatsApp message carries a link that adds the booking when you tap it.

### Your calendar
- Month view with a dot for each booking, and a day agenda
- Upcoming list, filtered by Pending or Confirmed
- Confirm, remind, message, reschedule, cancel and notify, mark done, delete (with undo)
- Add walk-ins and phone bookings, and **Block time** for lunch, appointments or days off
- Overlap warnings, and times already booked are hidden from clients
- Backup and restore

## Set it up on Netlify

You need a free GitHub account and your Netlify account.

1. Put this folder in a GitHub repository (new repository, upload or push the files).
2. In Netlify choose **Add new site > Import an existing project > GitHub**, pick the repository and deploy. The settings come from `netlify.toml`, so just click **Deploy**.
   - If you already have a Netlify site made by dragging a folder in, make a **new** site this way instead. Drag and drop doesn't build the booking server. You can move your `tales-hair` name over later in **Site configuration > Change site name**.
3. In Netlify open **Site configuration > Environment variables** and add:
   - `ADMIN_KEY`: a long password only you know (for example 4 or 5 random words). This protects your calendar.
   - `NTFY_TOPIC` (optional): a hard-to-guess name, for example `tales-hair-7k2m9q`. See "Phone notifications" below.
4. In Netlify go to **Deploys > Trigger deploy > Deploy site** so the new variables take effect.
5. On your phone open `https://YOUR-SITE.netlify.app/#admin`, go to **Settings > Calendar sync**, enter your `ADMIN_KEY` and tap **Connect**. Bookmark that page (or Add to Home Screen).

Test it: make a booking from another phone and watch it appear in your calendar.

### Phone notifications (optional, free)
Install the **ntfy** app (iPhone or Android), tap **+**, and subscribe to the same name you used for `NTFY_TOPIC` (server `ntfy.sh`). Each new booking request then sends a push notification to your phone, with the name, style, date and time, even if the client never taps Send in WhatsApp. Anyone who knows the topic name could read or send messages to it, so keep it private and random.

## Edit your details
Everything is in `config.js`: business name, logo, WhatsApp number, opening hours, days off, price list (Labour only and Hair inclusive), notices and durations. Edit it on GitHub (pencil icon) and Netlify updates the site in a minute.

- **Style times:** the `mins` values are estimates. Set them to your real timings, since they decide how much of your day each booking blocks.
- **Logo:** replace `assets/logo.png` (a transparent PNG works best).
- **Background video:** `assets/bg.mp4` and `assets/bg.jpg` play behind the client pages only. Keep the video under about 2 MB. Set `bgVideo: ""` to switch it off.
- **Your WhatsApp number:** `whatsapp` in `config.js`, with the country code and digits only.

## Limits (please read)
- **Anyone can send a booking request.** To limit spam the server checks every request (valid date and time, plausible length, no overlap with an existing booking), but it can't tell a real client from a fake one. If someone submits fake bookings, delete them in your calendar, and ask me to add a per-phone limit.
- **WhatsApp still needs the client to tap Send.** A website can't send WhatsApp messages from your number on its own. The ntfy notification and the calendar cover you if they don't. Automatic WhatsApp messages need Meta's WhatsApp Business Cloud API, which can be added later.
- **Deposits** are only mentioned in the notices. The site doesn't collect them.
- **Prices and durations** come from `config.js`, and the server trusts what the booking page sends. Don't rely on it for payments.
- Your calendar login is the `ADMIN_KEY` saved on your phone. If you lose the phone, change `ADMIN_KEY` in Netlify and redeploy.

## Not using Netlify?
Set `api: ""` in `config.js`. The site then works the old way: clients' WhatsApp messages carry a link that adds the booking to your calendar when you tap it, and your calendar is saved only on your phone. GitHub Pages works for that mode.

## Files
- `index.html` the site and the calendar
- `config.js` your settings
- `netlify/functions/api.mjs` the booking server
- `netlify.toml`, `package.json` Netlify settings
- `manifest.webmanifest`, `sw.js`, `assets/` installable app, logo, icons and video
