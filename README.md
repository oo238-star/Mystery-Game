# CaseFile — Interactive Detective Game

CaseFile is a spooky mystery game built with plain HTML, CSS, and JavaScript. Review nine richly illustrated case files, inspect clues, compare suspect timelines, and explain your deduction. The interface follows the provided detective case-file reference, with an illustrated midnight investigation-room backdrop, optional spectral effects, and browser-generated ambient audio.

## Main user flow

1. Browse nine investigations in the case carousel: the Blackwood manor, stolen masterpiece, Miller's jazz club, Ashwood House, the Hollow Creek train, the Nocturne Hotel, Hollowmere Lighthouse, Briar Hill Orchard, and the St. Oran's west wing.
2. Read the case briefing and compare the persons of interest.
3. Open and inspect every clue. Hints are available if you get stuck.
4. Choose a suspect and submit your deduction. Incorrect theories get a nudge; a correct theory reveals the solution and reasoning takeaway.
5. Review your active case files and achievements. Progress is saved in the current browser.

## Minimum version

The minimum version is complete: it has nine playable investigations, original illustrated card art, clue review, progressive hints, deduction feedback, solution explanations, responsive layouts, and browser-local progress. It has no accounts, backend, or package dependencies.

## Server routes

None. GitHub Pages serves the static app files; the browser handles navigation, game state, and local saves.

## Future features

- Add a larger case catalog with cases that can be played repeatedly.
- Add optional difficulty levels, timed rounds, and hint limits.
- Add clue-linking and timeline-board challenges, with accessible keyboard controls.
- Add account-based cross-device progress only if a trusted backend is introduced.

## Run locally

Open `index.html` in a browser. There is no build step, package manager, or server dependency.

## Published application

Play the live game: **[CaseFile — open the application](https://oo238-star.github.io/Mystery-Game/)**

Source repository: [oo238-star/Mystery-Game](https://github.com/oo238-star/Mystery-Game). GitHub Pages is enabled from the `main` branch at the repository root.

The project is separate from the portfolio website. The published URL can be opened on any computer. There is no server, account, or cross-device sync; save progress stays in the browser on the device where it was played.

## Files

- `index.html`: Case selection, navigation, investigation, and case screens.
- `styles.css`: Responsive, spooky case-file visual theme.
- `game.js`: Case content, clue flow, hints, deductions, achievements, and local progress.
- `assets/scenes/`: Original spooky SVG illustrations used for the case cards.
- `assets/detective-office.svg`: Original detective-office scene used as the atmospheric page background.
