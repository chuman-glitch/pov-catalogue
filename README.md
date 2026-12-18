# POV Labs data catalogue

A standalone page for outreach: labs browse what we can deliver, add what fits, write a custom spec, and send a request. A work email is required before anything is sent; quotes go out by email. It is **not part of the official site** (the `povlabs` repo) and changes nothing there.

```
index.html             the page (noindex: keep it out of search engines)
assets/catalogue.js    the catalogue content, filtering, selection and form sending
assets/catalogue.css   catalogue styles
assets/base.css        a frozen copy of the official site's styles, for the same look
assets/favicon.*       icons
```

Run locally: `python3 -m http.server 4210 --directory catalogue-app`, then open http://localhost:4210/.

## Things to know

- Everything in `assets/catalogue.js` is readable by anyone who opens the page. Keep prices, supplier names, device model names and recording locations out of it.
- Clients see totals per category only, never how many sources sit behind a number or hours per single source or device. The internal per-device breakdown lives in the "Data Catalogue v2" tab of the market database; its "目录页对应" column says which category each row counts toward.
- Volumes are indicative (supplier figures, not yet verified). Change them in `CATALOGUE.stats`, `CATALOGUE.blocks` and `CATALOGUE.rigs`.
- Requests are sent by FormSubmit to the address in `CONFIG.FORM_ENDPOINT`. Add `?ref=<name>` to a link and the request email shows it under "Link reference".
- Source for the content: the "Data Catalogue (Internal)" tab of the market and channels database, and the scene and task table from the off-the-shelf supplier.
