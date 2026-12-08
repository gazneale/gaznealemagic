# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users (inferred from site copy, llms.txt and page structure): people in Sheffield and across the UK planning a wedding, party or private/corporate event who want to book a close-up magician or a seated parlour show. A second, distinct audience uses the site too: bar and venue managers considering Gaz for a residency (dedicated `bars.html` page with venue-specific proof and a free-first-night offer).

## Product Purpose

Booking site for Gaz Neale, a close-up magician and sideshow performer based in Sheffield (10+ years of experience, began at Sheffield's Magick Lounge). Success means enquiries: a visitor picks an act, sees proof (gallery, reviews, client logos), and gets in touch by phone or email to claim a date.

## Positioning

A magician who combines close-up sleight of hand with genuine sideshow stunts (fire eating, fire breathing, mind-reading) — learned from circus performers, not a stage-magic tradition. Offers both roving close-up magic and an intimate 45–60 minute seated Parlour Show for private events, corporate hospitality and festivals.

## Operating Context

- Performances happen at weddings, parties, private events, bars/venues (residencies) and festivals; close-up work needs no stage or setup.
- Site content confirms collaborations/projects: The Inferno Aces (sideshow and variety crew), #100DaysOfMagic (100 consecutive days of magic videos), and past clients including Nando's and Cineworld (logo images in `images/`).
- Booking is direct, personal contact: email gazneale@gmail.com, phone 07581 281326.

## Capabilities and Constraints

- Static HTML/CSS/JS site: `index.html` (single-page booking site with sections: about, acts, gallery, reviews, booking), `bars.html` (venue/bar pitch), `faq.html` (booking questions). No build step; open `index.html` in a browser.
- Live at https://gaznealemagic.com/ with `sitemap.xml`, `robots.txt`, `llms.txt`; structured data (schema.org PerformingGroup) and social sharing cards already in place.
- Contact details in the Booking section are real and confirmed by `llms.txt` and structured data.
- Open decisions (not confirmed by the user yet): whether the FAQ page covers all current booking questions, whether review quotes are final/cleared for use, and any additional audiences (e.g. corporate bookers as a distinct audience).

## Brand Commitments

- Name: Gaz Neale, "Gaz Neale — Magician"; taglines on the site lean into the curious/impossible voice ("Choose Your Impossible", "Claim a Date in the Impossible", "First night is free. Genuinely.").
- Assets on hand: transparent logo (`images/logo-white.png`), square logo (`images/logo.jpg`), favicon and apple-touch icon, portrait with black background removed.
- The site's written voice is confident, playful, plain-spoken British English (en-GB), with genuinely free offers and receipts-style proof sections.

## Evidence on Hand

- Real photography: portrait (`photo-portrait.png`), close-up and parlour shots (`photo-closeup.jpg`, `photo-parlour.jpg`), gallery set (`photo-01`–`photo-06.jpg`).
- Client logos: Nando's and Cineworld (`client-nandos.png`, `client-cineworld.png`).
- A reviews section on the home page and a "receipts" proof section on `bars.html`.
- Public profiles and projects: Facebook (gaznealemagician), Instagram (gaznealemagic), The Inferno Aces, #100DaysOfMagic YouTube channel.
- No real testimonials were found marked as placeholder (README's placeholder checklist appears already completed), but review quotes have not been confirmed with the user as final.

## Product Principles

- Proof over promise: show the visitor real photos, named clients, reviews and "receipts" before asking for the booking.
- Make the next step obvious: every page funnels to phone/email contact with a low-pressure, personal invitation.
- Keep it fast and simple: a static site that opens anywhere, no installs, videos loading only on click.
- Speak in the performer's own voice: playful, honest, Sheffield-rooted.
