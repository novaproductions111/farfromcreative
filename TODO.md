# Far From Creative, open items

## Contact form, move to Zoho Forms (decided)
- Build the form in Zoho Forms, then Publish and grab the Embed code (iframe or script).
- Send that embed to swap into the contact section. The current Netlify form stays live as a backup until the swap, so no lead is lost.
- Inside Zoho, connect the form to Zoho CRM so leads land there. Zoho CRM integrates with his Zoho Books for the lead to invoice flow.

## Confirm now
- Netlify Forms email notification routes to jackel@farfromcreative.com (Forms, create-with-us, Settings and notifications, Add email notification).

## Rebuild backlog (from the master brief; Booqable already handles rentals)
- Expand Photography into a proper Work / Portfolio section (configurable categories, project pages).
- Add Services page.
- Add About page.
- Tidy the Booqable rentals presentation.
- SEO: per-page titles and meta descriptions, Open Graph tags, sitemap.xml, robots.txt.
- Analytics setup.
- Performance pass (image sizes, lazy loading).

## Repo and deploy
- GitHub: novaproductions111/farfromcreative (private), branch main.
- Netlify: continuous deploy from main. Build command empty, publish directory is the repo root.
- Local working copy mirrored from the live site at ~/farfromcreative-live.
