# CaseFile — Interactive Detective Game

CaseFile is a small, spooky mystery game built with plain HTML, CSS, and JavaScript. Review the case files, inspect clues, compare suspect timelines, and explain your deduction. The interface follows the provided detective case-file reference.

## Main user flow

1. Pick one of three investigations from the case board.
2. Read the case briefing and compare the persons of interest.
3. Open and inspect every clue. Hints are available if you get stuck.
4. Choose a suspect and submit your deduction. Incorrect theories get a nudge; a correct theory reveals the solution and reasoning takeaway.
5. Review your active case files and achievements. Progress is saved in the current browser.

## Minimum version

The minimum version is complete: it has three playable investigations, clue review, progressive hints, deduction feedback, solution explanations, responsive layouts, and browser-local progress. It has no accounts, backend, or package dependencies.

## Server routes

None. GitHub Pages serves the static app files; the browser handles navigation, game state, and local saves.

## Future features

- Add a larger case catalog with cases that can be played repeatedly.
- Add optional difficulty levels, timed rounds, and hint limits.
- Add clue-linking and timeline-board challenges, with accessible keyboard controls.
- Add account-based cross-device progress only if a trusted backend is introduced.

## Run locally

Open `index.html` in a browser. There is no build step, package manager, or server dependency.

## Publish as an application

This project is independent from the portfolio website and is ready to publish as its own GitHub Pages site:

1. Create a new **public** GitHub repository named `casefile-mystery`.
2. Add the files in this folder to the repository and push them to the `main` branch.
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. GitHub Pages should publish the app at `https://oo238-star.github.io/casefile-mystery/`. It may take a few minutes after the first deployment. The link will not be live until the separate GitHub repository exists and Pages is enabled.

The app does not have a server, accounts, or sync. The published URL can be opened on any computer, while save progress stays in that browser on that device.

## Files

- `index.html`: Case selection, navigation, investigation, and case screens.
- `styles.css`: Responsive, spooky case-file visual theme.
- `game.js`: Case content, clue flow, hints, deductions, achievements, and local progress.
