# Website Friseursalon Olga Hanke

Info page for Friseursalon Olga Hanke in Roßlau: opening hours and contact only, no
bookings or products. Astro, static output, deployed to GitHub Pages.

- Visible site text is German (exception to the English UI string rule). Code, comments
  and docs stay English.
- All content lives in `src/data`, one JSON file per CMS menu entry. Don't let two entries
  share a file, or the CMS reports a conflict on every second save. The owner is not
  technical and edits it through Pages CMS (`.pages.yml`); every save is a commit that
  triggers the deploy. `contact.json` is fixed and not in the CMS. `gallery.json` isn't either,
  because the photos need to be checked and prepared first.
- The CMS commits to `main` at any time. Run `git pull --ff-only` once at the start of a
  session, without asking, and `git pull --rebase` right before every push.
- Keep the data structure form-friendly: named fields and lists of objects
  (e.g. `{ from, to }`), no nested arrays or tuples. Any structure change needs a
  matching `.pages.yml` change.
- The build validates the data files with a schema (time format, `from` before `to`,
  dates). Invalid data must fail the build, so the live site stays on the last good
  version. Exception: a missing or broken photo in the news is left out.
- Ship no client JS except the small script for the arrows of the carousels (news and photos).
- Gallery photos live in `src/assets/gallery`. Commit them reduced and without metadata (GPS),
  never the original files from the phone. `src/assets/news` holds the owner's uploads from
  the CMS. The build makes working copies and converts HEIC (`src/integrations/newsPhotos.ts`).
- No cookies, no external embeds or requests (Google Fonts, embedded Maps, analytics).
  Anything like that requires updating the privacy page.
- Impressum and Datenschutz are legally required. Keep them and keep them in sync with
  `contact.json`.
- The repo is public. Nothing private goes in beyond what the Impressum shows anyway.
- The user starts the dev server (`npx astro dev`). Don't start it in the background.
- Look up Astro features in the docs before using them: https://docs.astro.build
