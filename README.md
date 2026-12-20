# Far From Creative

Static website for Far From Creative (creative production, photography, studio, live AV, and equipment rentals). Hosted on Netlify.

## Stack

- Plain static HTML, CSS, and JavaScript. No build step.
- Shared nav and the "Create With Us" contact form are injected on every page by `js/main.js`.
- **Rentals:** embedded [Booqable](https://booqable.com) store (product list + datepicker) on `rentals.html`. Inventory, availability, orders, and the admin side all live in Booqable.
- **Contact form:** Netlify Forms (form name `create-with-us`). Submissions appear in the Netlify dashboard under Forms. Email notifications are configured there (currently routed to jackel@farfromcreative.com).

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home |
| `photography.html` | Photography / portfolio |
| `rentals.html` | Equipment rentals (Booqable) |
| `studio.html` | Studio |
| `gigs.html` | Live |

## Design

- Palette: black + warm off-white "bone". Fonts: Cinzel (display) + Jost (body), via Google Fonts.
- Photography shown grayscale for a consistent black-and-white look.
- Tokens live at the top of `css/style.css`.

## Deploying

Currently deployed to Netlify by drag-and-drop. Moving to Git-connected continuous deploy: connect this repo in Netlify (Site configuration, Build and deploy, Link repository) with no build command and the publish directory set to the repo root.

## Note

This repo was reconstructed from the live site. Before switching Netlify to deploy from Git, confirm every asset the live site serves is present here (diff against the current deploy), so nothing drops.
