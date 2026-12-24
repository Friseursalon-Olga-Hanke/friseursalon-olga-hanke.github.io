# Website Friseursalon Olga Hanke

Info page for Friseursalon Olga Hanke in Roßlau: opening hours and contact only, no
bookings or products. Astro, static output, deployed to GitHub Pages.

- Visible site text is German (exception to the English UI string rule). Code, comments
  and docs stay English.
- All content (hours, special hours, contact) lives in one data file. The owner is not
  technical and edits it through Pages CMS (`.pages.yml`); every save is a commit that
  triggers the deploy.
- Keep the data structure form-friendly: named fields and lists of objects
  (e.g. `{ from, to }`), no nested arrays or tuples. Any structure change needs a
  matching `.pages.yml` change.
- The build validates the data file with a schema (time format, `from` before `to`,
  dates). Invalid data must fail the build, so the live site stays on the last good
  version.
- Ship no client JS except the small "open now" status script.
- No cookies, no external embeds or requests (Google Fonts, embedded Maps, analytics).
  Anything like that requires updating the privacy page.
- Impressum and Datenschutz are legally required. Keep them and keep them in sync with
  the data file.
- The repo is public. Nothing private goes in beyond what the Impressum shows anyway.



@AGENTS.md