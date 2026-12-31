# WiFi2Go AI

An installable, local-first offline content pack for iPhone, Android, and desktop. Prepare the pack at home and use the saved content on the road without a cellular connection.

**Important:** WiFi2Go does not store or transfer an internet connection. It stores content. Live calls, messaging, browsing, and location sharing require network access.

## Run locally

Requires Node.js 20+; the app itself has no external runtime dependencies.

```sh
npm start
```

Open http://localhost:4173. Wait for the offline-ready message. Add notes or files, disconnect the network, and reload.

## Use on a phone

Host the static application over HTTPS. For GitHub Pages, create a repository, push the source, and in Settings → Pages select Deploy from a branch, main, / (root). Pages visibility follows your account/plan and repository settings; review publication permissions first. Open the resulting HTTPS URL while online.

- iPhone: Safari → Share → Add to Home Screen.
- Android: Chrome → menu → Install app / Add to Home screen.
- Make sure the offline-ready message appears, add content, and test in airplane mode.

## Supported features

- Import files: PDFs, images, videos, audio, text, and other downloadable files. Browser/media codec support varies.
- Create notes or paste webpage text.
- Download public web text when the remote server permits cross-origin browser fetches. No CORS bypass, credentials, or paywall bypass. Scripts, images and layout are not retained; webpage text has a 250,000-character cap.
- Share an unencrypted portable content pack (up to 40 MiB) with another device by exporting and importing a JSON file. Send through AirDrop, nearby sharing or your preferred file-transfer method.
- Search title, category and extracted text.
- Offline retrieval assistant: matches questions to relevant excerpts in saved text; always includes source links to the local item. This is deterministic retrieval, not generative AI. PDF and image text extraction is not implemented.
- Save in IndexedDB; the service worker caches the app shell. No account, analytics, remote AI or backend.
- Configurable storage cap from 50 MiB to 1 GiB (approximate accounting); individual large files can fail if browser quota is insufficient.
- Manually refresh saved webpages, or optionally refresh when reconnecting on any network while the app is running. A PWA cannot reliably identify a specific home Wi-Fi network or guarantee background synchronization.
- Persistent storage request; browser storage may still be cleared or evicted. Maintain original copies.

Offline maps can be imported as image or PDF reference files; there is no live map routing or GPS feature. No emergency messaging or hotspot access is provided.

## Tests

```sh
npm test
npm install --no-save playwright
npx playwright install chromium
npm run test:e2e
```

If using system Chromium, set CHROMIUM_PATH to its executable path.

## Architecture

- Static HTML/CSS and ES modules.
- core.js: text retrieval, file classification, input validation, pack budget.
- db.js: IndexedDB persistence.
- app.js: controls, imports, text extraction, reader and settings.
- sw.js: offline application shell caching.
- manifest.webmanifest: installable app metadata.

No server is needed for production beyond static HTTPS hosting. The Node server is for local testing.

## Roadmap

1. Native app integration for Wi-Fi-aware scheduled synchronization.
2. Optional on-device small language model and document citations, subject to available RAM and storage.
3. PDF/OCR indexing and offline map datasets.
4. Encrypted pack sharing and family-managed content packs, with consent.

## Publish to your own repository

Run the following from the project directory after authenticating GitHub CLI on your computer. If you downloaded a source ZIP rather than cloned a repository, first run `git init -b main`, `git add .`, and `git commit -m "Initial WiFi2Go app"`.

```sh
gh auth login
gh repo create wifi2go-ai --private --source=. --remote=origin --push
```

For an existing empty repository, use its actual clone URL instead:

```sh
git remote add origin https://github.com/YOUR_USERNAME/wifi2go-ai.git
git push -u origin main
```

Never place GitHub credentials in app source.
