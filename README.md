# Mitti — hyperlocal farm investing

A clickable prototype made for **Hack for Good**. It shows how a small investor can put money into a nearby farm, follow the crop, and get the harvest home. No sign-up, no backend, no real money.

- Live site: https://mitti-farm-investing-prototype-3kc0cb.freebuff.site
- Language: English, తెలుగు, हिंदी, தமிழ்

## Run it

No build step and no install.

1. Unzip the folder.
2. Open `public/index.html` in a browser.

All data is saved in your browser (local memory). The demo works offline.

## Pages

The site uses hash links, so you can share a page by copying its address.

| Page | Address |
| --- | --- |
| Home | `#/` |
| Explore farms | `#/explore` |
| Farm detail | `#/farm` |
| My investments | `#/portfolio` |
| Community hub | `#/community` |
| Farmer console | `#/farmer/f1` |
| Admin verification | `#/admin` |
| Trust & policy | `#/trust` |

## The three roles

Use the switch in the top bar to change role.

- **Investor** — explore farms, open a farm, invest, track the crate, chat in the community hub.
- **Farmer console** — see the crop stage, post an update, ask for the next payment.
- **Admin verification** — check farm papers, agree to the split tracker, and turn the language option on or off.

## What the demo shows

- **Split-approval tracker.** Money moves only when the farmer, the investor and the admin all agree.
- **Farm trust drawer.** Soil test, land papers, water source and the last visit, in one place.
- **Voice to English.** A farmer can speak in a local language and get an English note.
- **Guided demo stepper.** A short walk-through for judges. Start it from the home page.
- **Whole-site language switch.** The top bar changes the text of every page, the windows and the messages. If the admin disables it, the site returns to English and shows a "Locked by admin" tag.

## Files

```
README.md
LICENSE                MIT licence
.gitignore             files git must not upload
manifest.json          host settings
worker.js              small server file that serves the folder
public/                the site (used by the live host)
  index.html           the page
  app.js               all app logic, pages, language engine
  lexicon.js           Telugu, Hindi and Tamil words
  styles.css           styles
  images/              two photos
docs/                  same files, for GitHub Pages
```

**For GitHub Pages:** open Settings, then Pages, and set the folder to `docs`. The link is then `https://YOUR-NAME.github.io/YOUR-REPO/`. When you change a file in `public/`, copy it to `docs/` too, or the GitHub link shows the old page.

## How the language switch works

Every visible text is looked up in `public/lexicon.js` after the page draws. If a word is missing there, the English text stays. Names, villages, farmer notes, dates and rupee amounts stay as written, because they are real content.

To add a word, add a line to `strings` in `lexicon.js`. The order of the three values is Telugu, Hindi, Tamil.

## Reset the demo

Click **Reset demo data** in the note at the bottom of the left menu. The data is kept under the name `mitti-demo-v4` in the browser.

## Limits

- Data stays in one browser. Two people do not see the same data.
- There is no server, no login and no payment. All numbers are sample data.
