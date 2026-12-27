# Friseursalon Olga Hanke

Website of a hair salon in Roßlau, Germany: news, photos, team, services, opening hours and contact.
There are no bookings and no shop.

Live: https://friseursalon-olga-hanke.github.io

Built with [Astro](https://docs.astro.build), Tailwind CSS and daisyUI as a static site, without
cookies or external requests. The visible text is German, code and comments are English.

## Development

Needs the Node.js version from `engines` in `package.json`.

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the site to `dist/`                   |
| `npm run preview` | Show the result of the build                |

The dev server has two menus in the corner for trying out the colours and fonts.

The CMS commits to `main` at any time, so pull before you start and before you push.

## Content

The owner edits the content in [Pages CMS](https://pagescms.org). Every save is a commit that
publishes the site again.

| File                      | Content                                       | In the CMS |
| :------------------------ | :-------------------------------------------- | :--------- |
| `src/data/news.json`      | News, with an optional photo and end date     | yes        |
| `src/data/hours.json`     | Opening hours, vacations and other exceptions | yes        |
| `src/data/team.json`      | Team members                                  | yes        |
| `src/data/services.json`  | Services                                      | yes        |
| `src/data/design.json`    | Colours (also by season) and font             | yes        |
| `src/data/gallery.json`   | Photos of the salon                           | no         |
| `src/data/contact.json`   | Address, phone, email                         | no         |

- `.pages.yml` describes the forms of the CMS, `src/data/salon.ts` checks the files during the
  build. Change both together. Invalid data stops the build, and the last good version stays online.
- News photos can have any file name and may be HEIC files from an iPhone. The build prepares them
  (`src/integrations/newsPhotos.ts`) and leaves out missing or broken ones.
- Gallery photos are in `src/assets/gallery`. Reduce them and remove the metadata, such as the
  location, before committing.

## Deployment

GitHub Actions publishes the site to GitHub Pages:

- `deploy.yml` runs on every push to `main`.
- `nightly.yml` rebuilds the site every night, which removes expired entries and changes the colours
  with the season.

If a change doesn't show up, look for a failed run in the Actions tab first.

## Rights

There is no license for reuse. Photos: © Olga Hanke.
