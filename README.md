# SUDUMANN Downloads

Official download site for SUDUMANN games and apps, served with GitHub Pages:
**https://sudumann.github.io/Downloads/**

Plain HTML, CSS and JavaScript. No build step, frameworks or web fonts, so it loads fast on any phone.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Home: slideshow of every release (the problem it solves), then all apps and games |
| `games.html` | All games |
| `apps.html` | All apps and widgets |
| `coming-soon.html` | Titles in development |
| `app.html?id=<id>` | One app: details, downloads, checksums, reviews |
| `help.html` | Install guide and the SHA-256 table |

Every list, card, detail page and checksum row is built from **`assets/catalog.js`**. That file is the only place you list an app.

## Themes

The sun/moon button in the header switches between **Light**, **Dark** (soft charcoal), **Night** (true black, dimmer text, easy on OLED screens at night) and **System** (follows the phone or PC setting, and changes live when it does). The choice is remembered per browser.

## Turn on GitHub Pages

Repository **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.

## Publishing a new build

1. Copy the file into `downloads/` (for example `downloads/OGFlac.apk`). Keeping the same file name keeps the link stable.
2. Open `assets/catalog.js`, find the app and update its `files` entry: `file`, `version`, `size` and `sha256`.

   ```
   certutil -hashfile downloads\OGFlac.apk SHA256
   ```
3. Commit and push. Cards, the detail page and the checksum table all update. Download counts and reviews carry over, because they are stored per app id.

Set `play` to the Google Play URL once an app is listed; it gets a Google Play button, and `files: []` is fine if there is no direct download.

For something shared as source code, set `repo` to its GitHub URL and `files: []`.

A released app or game also takes `problem` (the question shown big in the home slideshow) and `solution` (one line answering it). `features`, `note` and `shots` are optional extras for its detail page.

A file with `file: ''` shows as a greyed-out **Soon** button.

To add a brand-new app, copy an existing entry in `catalog.js` and give it a new lowercase `id` (letters, numbers and hyphens only). Use `kind: 'game'`, `'app'` or `'soon'`.

GitHub blocks single files over 100 MB and warns above 50 MB. For bigger installers, upload the file to a **GitHub Release** and put its download URL in `file`.

## Download counts and reviews

GitHub Pages can only serve files, so counts and reviews are kept in a free **Firebase Firestore** database that the page talks to directly. There is no server to run. Until you finish the steps below, counters and the review form stay hidden and everything else works.

What visitors get:

- Every click on a download button adds 1 to that file's counter.
- A **நன்றி! Nanri** note appears when they download, inviting a review.
- Each app page has a 1–5 star review form (name required, comment optional). After posting they see a **நன்றி** thank-you.
- Someone who downloaded but never reviewed gets a polite reminder banner on a later visit (snoozed for a week if dismissed).

### Setup (about 10 minutes, once)

1. Go to <https://console.firebase.google.com> and **Add project** (for example `sudumann-downloads`). Google Analytics is not needed.
2. **Build → Firestore Database → Create database.** Choose *production mode* and a nearby region such as `asia-south1` (Mumbai).
3. Open the **Rules** tab, paste the contents of `firestore.rules` from this repository, and **Publish**.
4. **Project settings (gear icon) → General.** Copy the **Project ID** and the **Web API Key**.
5. Put both in `assets/config.js`:

   ```js
   firebase: { projectId: 'sudumann-downloads', apiKey: 'AIza…' }
   ```
6. *Recommended:* in Google Cloud Console → **APIs & Services → Credentials**, open that API key and set **Website restrictions** to `https://sudumann.github.io/*` and **API restrictions** to *Cloud Firestore API*. The key is meant to be public, and this stops other sites from using it.
7. Commit and push.

### Things worth knowing

- **Counts are download clicks**, not installs. Bots and repeat clicks add to them; double-clicks within 4 seconds are ignored.
- **Reviews appear immediately.** The rules check the shape of each review (1–5 stars, name up to 40 characters, comment up to 500) and forbid editing or deleting from the site, but they cannot stop someone from posting spam or a fake rating. Delete anything unwanted in the Firebase console: **Firestore Database → Data → `reviews`**.
- Counters live in `counters` (one document per file, e.g. `og-flac-android`). You can correct a number there by hand.
- The free Spark plan has daily limits (20,000 writes a day). If a spammer used them up, counting and reviews would pause until the next day; nothing is ever billed on Spark.
- Review text is always shown as plain text, never as HTML.

## Other links

- **YouTube:** paste your channel URL into the two `href=""` links marked `data-optional` (the Google Play notice on the home page and the footer on each page). They stay hidden until they have a URL.
- **Google Play:** when a listing goes live, replace the "Google Play listing coming soon" line in `site.js` (`cardHTML`) with a link to the listing.

## Files

```
index.html, games.html, apps.html, coming-soon.html, help.html, app.html
assets/site.css            all styles, including the Light / Dark / Night themes
assets/site.js             theme menu, pages, download counting, reviews, thank-you notes
assets/catalog.js          every game and app: the only file you edit to publish a build
assets/config.js           Firebase settings for counts and reviews
assets/brand/              wordmark (dark and light versions)
assets/img/                card covers, app icons, social preview (og.jpg)
firestore.rules            database rules to paste into Firebase
favicon.svg, apple-touch-icon.png
downloads/                 APK / EXE files
```
