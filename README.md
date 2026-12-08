# Gaz Neale — Magician Website

A modern black & red, damask-textured single-page booking site
for Gaz Neale, close-up & stage magician (Sheffield).

## How to view it

Double-click `index.html` — it opens in any browser. No installs needed.

## What's done already

✅ Photos: `images/photo-portrait.png` (AI cut-out, b/w with colour pop on
   hover), `photo-closeup.jpg`, `photo-parlour.jpg`
   and `photo-01`–`photo-06.jpg` are wired in (about, act cards, gallery).
   To change one, just overwrite the file with the same name.
✅ Background: your own `images/background.jpeg` pattern, darkened and tiled
   site-wide (a darkened copy is saved as `background-dark.jpg`).
✅ The logo had its black background removed (`logo-white.png`, transparent)
   and now appears in the nav and at the top of the hero.
✅ Contact details are in place in the Booking section.

## What to add to make it yours (10 min)

Everything left to edit is clearly marked with a `TODO` comment in `index.html`.

### 1. Videos → YouTube embeds

1. Upload your clips to YouTube (public or **unlisted** both work).
2. Copy the video ID — the bit after `watch?v=` (e.g. `dQw4w9WgXcQ`).
3. In `index.html`, search for `VIDEO_ID_1` and `VIDEO_ID_2` and replace each
   with a real ID. Videos only load once a visitor clicks ▶, so the page stays fast.

### 2. Contact details — ✅ done, just check they're right

Your email and phone number are already in the Booking section.
Swap, edit or delete as you like.

### 3. Testimonials

Search for `Placeholder quote` — swap each for a real quote and name.
Styled as vintage "praise" cards, ready to go.

## Deploy it (free)

Pick either:

- **Netlify** — go to [app.netlify.com/drop](https://app.netlify.com/drop)
  and drag the whole `2026website` folder onto the page. Done — you get an
  instant URL, and you can later attach a domain like `gaznealemagic.co.uk`.
- **GitHub Pages** — create a repo, upload these files, and enable Pages in
  the repo settings.

## Structure

```
2026website/
├── index.html        ← all content & TODOs
├── robots.txt        ← tells search engines the site is crawlable
├── sitemap.xml       ← one-page sitemap for Google/Bing
├── css/style.css     ← all the styling
├── js/main.js        ← menu, video loading, small niceties
├── images/           ← photos, logos, background texture
└── README.md
```
