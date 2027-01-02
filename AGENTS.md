# Agent instructions for openamber-docs

This repository is the documentation site [openamber.nl](https://openamber.nl) for the OpenAmber
firmware ([Jordi1990/openamber](https://github.com/Jordi1990/openamber)). It is a VuePress 2 site;
`main` is deployed automatically by `.github/workflows/deploy-docs.yml`.

## Languages

- Dutch is the main language at `docs/`, English at `docs/en/`, German at `docs/de/`.
- **Every page change is made in all three languages** in the same PR. EN and DE pages contain no
  Dutch text except Home Assistant entity names (see below).
- EN and DE pages have their own slugs. A new page needs a row in `docs/.vuepress/slugs.js`
  (`[nl, en, de]`) and an entry in each language's sidebar in `docs/.vuepress/config.js`.
- Display labels in the docs are copied from the firmware's
  `src/openamber/ui/i18n/translations.yaml`, so they match the display in each language.
- Repository files (this file, README, workflows, code, comments, commit messages, PR titles and
  descriptions) are in English.

## Structure and style

- Settings pages follow the display: per category an overview page (e.g. `configuratie-tapwater.md`)
  with a screenshot of the tiles, and one page per tile in a folder
  (e.g. `configuratie-tapwater/boost.md`). Sub-tiles are sections on that page.
- Screenshots are taken from the firmware's virtual display (build of the matching firmware branch),
  per language: `docs/.vuepress/public/images/instellingen/<nl|en|de>/<screen>.jpg`.
  Use `<div class="screen-grid">` to show several screens side by side.
- Describe what is on the firmware `dev` branch. Do not add "only in beta" or "not yet in stable"
  remarks; only the update channel setting itself explains stable vs beta.
- Settings tables list for every setting: display label, what it does, range/default, and the
  Home Assistant entity **name** (no entity id). YAML examples use the real entity id
  (`number.openamber_<name>`).
- Home Assistant entity names stay Dutch in EN and DE pages, with a short tip that the names are Dutch.
- Explain both ways to control a feature where it applies: on the display and from Home Assistant.
- Bug reports go to the firmware repository's issues (issues are disabled here).

## Checks

- `npm ci && npm run docs:build` must succeed before a PR is ready (output `docs/.vuepress/dist`).
- Check that the language switch opens the same page in the other languages (slugs.js row).

## Pull requests

- **Always link the firmware PR.** Every docs PR links the PR in Jordi1990/openamber that it documents
  (`Firmware: Jordi1990/openamber#<n>`), and that firmware PR links back to this docs PR.
  A docs-only change (typo, restructuring) says `Firmware: none (<reason>)`.
- A docs PR that describes new firmware behaviour is merged after its firmware PR.
- Label the PR with `documentation`. Use the template in `.github/pull_request_template.md`.
