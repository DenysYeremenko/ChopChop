# ChopChop

**Turn your typing into salad.** Each keystroke or click cuts a piece on a tiny chopping board on your Mac. Finish a salad to unlock its illustrated recipe for two.

[Download for macOS](https://github.com/DenysYeremenko/ChopChop/releases/download/v1.0.2/ChopChop-1.0.2.dmg) · [Watch the 23-second demo](https://github.com/DenysYeremenko/ChopChop/releases/download/v1.0.2/ChopChop-demo.mp4) · [Releases](https://github.com/DenysYeremenko/ChopChop/releases)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/preview.png">
    <img src="docs/preview.gif" width="384" alt="ChopChop slices cucumber, dices potato and unlocks the Olivier salad recipe.">
  </picture>
</p>

## Get started

ChopChop runs on Apple silicon and Intel Macs with macOS 13 or later. The release is signed with Developer ID and notarized by Apple.

1. Open the DMG and drag ChopChop to Applications.
2. Launch ChopChop. Allow **Input Monitoring** to chop while you work in other apps, or choose **Only in this window**.
3. Type or click. Use **Settings → Keep window on top** to keep the board in view.

## Collect 24 salads

Start with Olivier. The thin red bar tracks each batch, and the green segments track the ingredients. A full cycle takes 33,408 presses or clicks. At 70 actions per minute, that is about eight hours.

Hover over a locked plate to see its name. Click a finished plate to see the quantities and directions. Use the arrow keys to browse recipes you have earned.

![The 24 illustrated salads](docs/plates.png)

## Privacy

The [native listener](native/main.swift) counts key presses and mouse clicks without reading typed characters, key codes or pointer positions. It checks the event type, repeat flag and target process to avoid double counting. Only counts reach the game from other apps.

ChopChop saves progress and preferences on your Mac. It has no analytics or network service. **Pause** stops the listener. Switch to **Only in this window** at any time.

If background chopping stops, check **System Settings → Privacy & Security → Input Monitoring**. After rebuilding locally, you may need to remove the old entry and add the current app. Choose **Enable across apps** in ChopChop and check for **Listening across apps**.

## Build and test

Install Xcode or the Command Line Tools. Quit any running copy before rebuilding.

```sh
bash scripts/check.sh
open build/ChopChop.app
```

This builds the app with a local signature and runs isolated smoke and WebKit tests. To build a universal DMG for local testing, run `bash scripts/build.sh --dmg`.

Open `web/index.html` to try the game offline in a browser. Only input inside the tab counts. To run the optional browser tests with Node.js, use

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.cjs
```

Edit [recipes](web/recipes.js) and [artwork](web/art.js). See the [illustrated cutting guide](docs/CUTS.md). Run `node scripts/demo.cjs` with Playwright, Chrome and FFmpeg to render the demo using staged progress.

## License

[MIT](LICENSE) © Denys Yeremenko
