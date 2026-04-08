# PromptRank

PromptRank is a terminal-style prompt quiz that helps users test their prompting skill, discover their AI profile, and generate a shareable result card.

## What It Does

- Presents 5 prompt scenarios
- Lets the user choose the best prompt or write their own
- Scores responses across clarity, creativity, technical depth, and strategy
- Generates a profile and Prompt IQ result
- Supports `Turkish`, `English`, and `Spanish`

## How Users Use It

1. Open the app in a browser
2. Choose a language from the top-right selector
3. Press `Start`
4. Complete all 5 scenarios
5. Pick one of the prompt options or use the custom prompt field
6. Review the final Prompt IQ and profile card
7. Download the result card or share it

## Run Locally

Because this is a static web app, no build step is required.

Option 1:
- Open [index.html](/Users/pc/Desktop/brain-storming/index.html) directly in a browser

Option 2:
- Serve the folder with any simple static server
- Example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project Structure

- [index.html](/Users/pc/Desktop/brain-storming/index.html): app layout
- [css/style.css](/Users/pc/Desktop/brain-storming/css/style.css): terminal UI styles
- [js/app.js](/Users/pc/Desktop/brain-storming/js/app.js): main app flow
- [js/i18n.js](/Users/pc/Desktop/brain-storming/js/i18n.js): language strings
- [js/scenarios.js](/Users/pc/Desktop/brain-storming/js/scenarios.js): scenario content
- [js/profiles.js](/Users/pc/Desktop/brain-storming/js/profiles.js): result profiles
- [js/scorer.js](/Users/pc/Desktop/brain-storming/js/scorer.js): custom prompt scoring
- [js/card.js](/Users/pc/Desktop/brain-storming/js/card.js): result card rendering/export

## Notes

- Language selection is saved in local storage
- The app is fully client-side
- `html2canvas` is used for PNG export

## Suggested Next Step

If this repo will be public-facing, the next practical step is to publish it with GitHub Pages, Vercel, or Netlify so users can access it without downloading the project.
