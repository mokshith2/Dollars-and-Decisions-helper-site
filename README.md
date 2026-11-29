# Dollars and Decisions — Table Companion

A helper for playing the physical Dollars and Decisions board game. Keep the CPX board and physical dice at the table; enter the active player and roll here to track balances, draw cards, and keep a shared decision log.

## Run locally

```bash
npm install
npm run dev
```

Build the static site with `npm run build`; Vite writes the deployable files to `dist/`.

## Play

1. Enter at least 2 player names.
2. Use the active player’s turn on the physical board, then enter the dice result and press **Record move**.
3. Every move is counted and logged, even when no card is assigned. Use **Next player** to pass the turn.
4. When the table wants a card, open **Add a decision or event card** and draw one. Enter the group’s decision and apply the card’s money effect (or another amount) to the balance.
5. Record an emergency when one occurs on the board, and use the quick adjustment controls for money changes outside a card.

All players are assumed to be of age, so cards are not age-gated: dice only move a player along the board, and a drawn card is an optional extra that does not change their position.

## Edit the deck

Open **Edit deck** to add, edit, or remove cards and categories. Browser changes are kept on this device. Export JSON to download the custom deck and copy its card/category data into the files in `docs/deck/` when you want to update the repo.

Deck files: `docs/deck/categories.json`, `docs/deck/decisions.json`, `docs/deck/events.json`, and `docs/deck/emergencies.json`. `docs/deck/age-cards.json` is kept as an archive of the old age-gated cards and is not loaded by the app.

## GitHub Pages

The site is published at <https://mokshith2.github.io/Dollars-and-Decisions-helper-site/> by the workflow in `.github/workflows/deploy-pages.yml`. Every push to `main` runs `npm ci`, `npm run build`, and deploys `dist/` with GitHub's Pages actions. You can also run it by hand from **Actions → Deploy to GitHub Pages → Run workflow**.

The first run needs Pages enabled for the repository. The workflow asks GitHub to enable it automatically; if that is rejected, open **Settings → Pages** once and set **Source** to **GitHub Actions**, then re-run the workflow.

The Vite build uses relative asset URLs, so the site works from the `/Dollars-and-Decisions-helper-site/` project path without changing `base`. No backend or secrets are required.

## License

See [LICENSE](LICENSE).
