# Type Step

Build a six-step modular type scale.

Commit dates show a synthetic demo history. They do not record actual development times.

## Run locally

Open `index.html` in a modern browser. No build or network connection required.

## Using Type Step

Choose a preset or edit the fields. Reset restores the opening example. Copy results uses the browser clipboard when available.

Each step multiplies the previous size before rounding. Caption sits one step below body. Preview shows title, body and caption.

## Browser checks

With Node.js and Chrome installed, run `npm install --no-save playwright-core` then `node check.mjs`. Checks cover the initial calculation, manual edits, presets, reset, labels and narrow screens.
