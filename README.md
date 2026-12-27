# Deepdaan Haveli: hotel website demo

A multi-page, scroll-animated website for a riverside heritage hotel in Haridwar, built with plain HTML, CSS and JavaScript.

**Live demo:** https://shiva8868.github.io/deepdaan-hotel/

> This is a demo. The hotel name, rates, timings, contact details and photos are placeholders.

## Pages

- Home, with a carved window that opens onto the evening Ganga aarti as you scroll
- Rooms, with a separate page for each of the six rooms
- Dining
- Haridwar guide
- Kumbh 2027 bathing dates
- Book a stay, with a live price total

## Features

- Scroll animations that respect the reduced motion setting
- Responsive layout for phone, tablet and desktop
- Hindi and English typefaces, hosted with the site
- No framework and no build step

## Structure

```
deepdaan-website/
  index.html    page content
  style.css     colours, type and layout
  app.js        rooms, rates, Kumbh dates, animation and booking form
  img/          photos
  fonts/        web fonts
.github/workflows/pages.yml    publishes the site to GitHub Pages
```

## Editing

- **Rooms and rates:** edit the `ROOMS` list near the top of `app.js`.
- **Photos:** replace a file in `img/` with a new one of the same name.
- **Contact details:** edit the footer in `index.html`.

Every commit to `main` republishes the site.

## Before a real launch

- Replace all placeholder photos with licensed or original ones
- Add the real hotel name, rates and contact details
- Connect the booking form, which currently only prepares a message to copy
- Remove the `noindex` tag from `index.html`

## Credits

Several room photos come from Colorlib hotel templates (CC BY 3.0). The licences of the other photos are unconfirmed, so do not reuse them. Fonts: Tiro Devanagari Hindi and Mukta (SIL Open Font License).

Built by [Shivam Raman](https://github.com/Shiva8868).
