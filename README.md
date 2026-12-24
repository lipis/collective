# Collective Tennis School

Website for [Collective Tennis School](https://www.collective-tennis.gr), a tennis academy in Thessaloniki, Greece. It has five pages in Greek (`/`) and English (`/en/`): lessons for every age, the team, Artemis Aslanisvili, the camps in Litochoro, and the titles.

**This is an unofficial project. The club doesn't run it and hasn't approved it yet.** The footer says so, and search engines are told not to index it until the club approves (`indexable` in `src/data/site.ts`).

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`, and `npm run format` runs Prettier.

## Edit it

- `src/data/site.ts`: contact details, age groups and the text of the pages, in both languages
- `src/data/people.ts`: the team
- `src/data/titles.ts`: results, each with its source
- `src/components/`: one file per page (`Home`, `Team`, `Artemis`, `Litochoro`, `Titles`), plus the drawings (`Ball`, `Thing`, `Olympus`)
- `src/styles/global.css`: colours, layout and the court that changes with the age

Built with [Astro](https://astro.build) and plain CSS. The site has no JavaScript, trackers, cookies or external requests. The Sofia Sans fonts are self-hosted, the icons are from [Phosphor](https://phosphoricons.com) and the flags from [flag-icons](https://flagicons.lipis.dev).

## Deploy

Every push to `main` deploys to GitHub Pages. Turn it on once under Settings → Pages → Source: GitHub Actions.

---

Made with ❤️ by [Lipis](https://lipis.dev)
