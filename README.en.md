# Computer Science Practice — home page

Home page of **Computer Science Practice**, a project with study material for the Computer
Engineering degree. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/en/

## What it does

- Introduces the project and how each subject is organised.
- Links to [Pathways](https://github.com/computer-science-practice/itinerarios), with the study plans of
  each university.
- Lists the published subjects, with a link to each one.
- Shows the project team in a pop-up window (`/#equipo`), which the subjects also link to.
- Has a concept search that looks through the cards of every subject, with its own results page
  (`/en/buscar/?q=…`).

## How it finds the subjects

Each subject lives in its own repository in the organisation. At build time, the home page:

1. Lists the organisation's public repositories with the `asignatura` topic.
2. Reads the manifest each one publishes (`/<subject>/subject.json`), with its name and
   description in both languages.
3. Shows only the subjects whose manifest is already published.

It then groups them by area, in the order given in `src/data/materias.json`. When a subject is published
it is added to that file; until then, it appears in a final group, "Other subjects".

For the search, it also reads the concepts each subject publishes (`/<subject>/conceptos.json`)
and puts them together in `/conceptos.json`. A subject that does not publish them yet is left out
of the search.

## Structure

```
src/i18n/            ← home page texts in Spanish and English
src/data/equipo.json ← team members
src/data/materias.json ← areas and order of the subjects
src/components/      ← home page template and team pop-up
src/lib/             ← subject loading and language helpers
src/pages/           ← pages in Spanish (root) and English (/en/)
```

The shared project data (site address, name, organisation) and the deployment come from the
shared [toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Working locally

Requires Node.js 22.23 or later.

```sh
npm install
npm run dev       # local server with live reload
npm run build     # builds the site into dist/
```

## Deployment

The site is built and published to GitHub Pages on every push to `main`, and once a day to
pick up subjects published since the last deployment.

## Licence

- **Texts** of the home page and the legal notice (`src/i18n/`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)).
- **Code** (everything else): [MIT licence](LICENSE).
