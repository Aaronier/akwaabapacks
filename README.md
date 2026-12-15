# Akwaaba Packs — Website

Static one-page website for [akwaabapacks.com](https://akwaabapacks.com), hosted on Hostinger.

## Files
- `index.html` — page content (sections are marked with comments)
- `css/style.css` — all styling (brand colours are at the top under `:root`)
- `js/main.js` — menu, animations, WhatsApp links and the contact form. **Set the WhatsApp number at the top.**
- `contact.php` — handles the contact form; set `$to` and `$from` at the top
- `images/` — put logo and product photos here and reference them as `images/photo.jpg`

## Placeholders
Anything not yet confirmed is marked `PLACEHOLDER` in the code and shown with a dashed yellow outline on the page
(class `ph`). Search for `PLACEHOLDER` to find them all. Remove the class once the real content is in.

## Updating
Edit locally → `git commit` → `git push`. Hostinger auto-deploys `main` into `public_html`.
Don't edit files directly on the server — they get overwritten on the next deploy.

## Caching
`index.html` loads `css/style.css?v=…` and `js/main.js?v=…`. **Bump the `?v=` number whenever CSS or JS changes**,
otherwise visitors' browsers may keep the old file and the page looks broken (e.g. huge icons).
