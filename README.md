# Hair Booking

A booking website for a hairstylist. Clients pick a style, a date and a time, then WhatsApp opens with their request ready to send to you. You get a private calendar to see every booking.

No server, no database, no monthly fees.

## How it works

1. A client opens your link, picks a service, date and time, and enters their name and WhatsApp number.
2. WhatsApp opens on their phone with a message to **your number**: name, phone, service, date, time, price and notes, plus a calendar link. They tap **Send**.
3. You get the message in WhatsApp. Tap the **calendar link** in it and your calendar page opens and adds the booking as *Pending*.
4. Open the booking and tap **Confirm and message client**. WhatsApp opens with a confirmation ready to send to them.

Your calendar is at `https://YOUR-SITE/#admin`. Bookmark it on your phone, or install the site and long-press the icon for the **Stylist calendar** shortcut.

### What you can do in the calendar
- Month view with a dot for each booking, and a day agenda
- Upcoming list, filtered by Pending or Confirmed
- Confirm, send a reminder, message, reschedule, cancel and notify, mark as done, delete (with undo)
- Add walk-ins and phone bookings yourself
- Overlap warnings when two bookings clash
- **Block time** for lunch, appointments or anything else, so clients can't book it
- **Shared availability**: booked and blocked times disappear from the client page (see below)
- Backup and restore by copy and paste

## Your logo and name
Your logo is `assets/logo.png` and your name is `business` in `config.js`. The logo shows at the top of the booking site and your calendar, and the app icons use it too. To change it, replace `assets/logo.png` with a new PNG (a transparent background works best, as the site draws it in black or white to suit light and dark mode).

## Background video
The client pages play a muted, looping video behind the content (`assets/bg.mp4`, with `assets/bg.jpg` as the still image). Your calendar page stays plain so it's easy to read and doesn't use extra data or battery. People who have reduced motion or data saver switched on see the still image instead.

To change it, replace `assets/bg.mp4` and `assets/bg.jpg`. Keep the video short (under about 10 seconds), muted, portrait, and under 2 MB so the site loads quickly on mobile data. To turn it off, set `bgVideo: ""` in `config.js`.

## Your price list
`config.js` already holds your Labour Only and Hair Inclusive price list (22 styles). Clients choose a tier first, then a style. The request message you receive says which tier they picked, for example *Bone straight (small) (Hair inclusive)*.

**Check the times.** Your price list doesn't say how long each style takes, so the `mins` values in `config.js` are estimates. Correct them to match your real timings, because they decide how much of your day each booking blocks.

The four notices from your price list (appointments encouraged, deposit, prices may change, confirm hair availability) show on the home page and the booking page. Edit them under `notices` in `config.js`.

## Set it up (10 minutes)

1. Open `config.js` and fill in your business name, address, **WhatsApp number**, opening hours and services. The WhatsApp number needs the country code and digits only, for example `260971234567`.
2. Put the folder on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Hair booking site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/hair-booking.git
   git push -u origin main
   ```
3. On GitHub open **Settings > Pages**, choose **Deploy from a branch**, `main`, `/ (root)`, and save. Your site will be live at `https://YOUR-USERNAME.github.io/hair-booking/`.
4. To change prices, hours or days off later, edit `config.js` on GitHub (pencil icon) and commit. The site updates in a minute or two.
5. Share your link in your WhatsApp status, Instagram bio and on flyers.

Leave `whatsapp` empty to try the site in demo mode.

## Stop double bookings: shared availability (optional, 5 minutes)

Without this step the site can't tell clients which times you've already booked. With it, the moment a request lands in your calendar, that time disappears from the booking page for everyone else. There is still no database or monthly fee: the booked times are kept in a small file called `busy.json` in your GitHub repository.

Only dates, start times and lengths are shared. **Never names, phone numbers or notes.**

1. Your repository must be **public** (GitHub Pages is free for public repositories).
2. In `config.js` set `github.repo` to your repository, for example `"yourname/hair-booking"`, then commit.
3. On GitHub create a token for your phone: **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
   - Repository access: **Only select repositories**, and pick this one.
   - Permissions: **Contents: Read and write**. Nothing else.
   - Copy the token.
4. Open your calendar (`#admin`) on your phone, go to **Settings > Shared availability**, paste the token and tap **Connect**.

From then on, every time you add, confirm, cancel, delete or block a time, the file updates by itself. Clients see the change within a minute or two. When a client taps send, the site also checks again and tells them if the time was just taken.

Keep the token private. It's saved only on your phone, and you can delete it any time on GitHub or with **Disconnect**.

## Blocking time off
In the calendar tap the **+** button, choose **Block time**, and enter a label, date and start and end time. Use it for lunch, appointments, travel and half days. For a whole day off, add the date to `closedDates` in `config.js`.

## Limits (please read)

- **The client has to tap Send in WhatsApp.** A website can't send WhatsApp messages from your number on its own. A request only reaches you once the client taps Send.
- **A time is held only once the request is in your calendar.** Between a client sending a request and you tapping its link, another client could still pick the same time. The calendar warns you about overlaps, and you can confirm one and move the other.
- **There's a short delay.** Updates take a minute or two to reach clients after GitHub rebuilds your site.
- **Your calendar lives on your phone.** Bookings are saved in the browser where you open `#admin`. Use the same phone and browser each time, and make backups from Settings.
- **Your calendar page is not password protected,** but it only shows bookings saved in the browser it's opened in, so a client opening it sees an empty calendar.

## Upgrade options

If you outgrow this, the next step is a small backend (for example Supabase or Firebase). It would let clients see taken slots in real time, put every booking into your calendar automatically with no tapping, and send you a WhatsApp message through the official WhatsApp Business Cloud API without the client doing anything. That needs a Meta business account and a server function to keep the API token secret.

## Files
- `index.html` the whole site and calendar
- `config.js` your settings
- `busy.json` the booked times shared with clients (updated by the site)
- `manifest.webmanifest`, `sw.js`, `assets/` let the site be installed on a phone and work offline
