# Birthday Club · The Birthday Exhibition

Biscuit delivers a fake-out birthday message. Open the gift to reveal seven interactive rooms.

A birthday site built with React, Vite, Three.js and GSAP. The project includes the ribbon renderer, interactive lettering, illustrated wishes, letter, print studio, finale, soundtrack and standalone HTML exporter. No API keys or backend are needed.

## Run locally

Use Node.js 24 and npm. Open a terminal in the folder containing this README and run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. The development command also builds the standalone gift template. Restart it after editing the experience if you want a fresh standalone export.

## Personalize

Edit the four fields at the top of `src/content.js` to change the default greeting. The placeholders use sample copy until you replace them. To keep a real letter out of the repository, use **Index → Personalize → Save HTML** instead. The exported HTML includes the greeting, audio and fonts. Share it only with the intended recipient. Preview changes stay in that browser and can override your edited defaults.

## Put the source on GitHub

Create an empty GitHub repository, then run these commands inside the extracted folder. Replace OWNER and REPO with your account and repository names.

```sh
git init -b main
git add .
git commit -m "Add The Birthday Exhibition"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

The hidden `.github` folder contains the optional publishing workflow. Include it and `.gitignore` if you upload the files manually. Keep `package.json` at the repository root.

## Publish on GitHub Pages

Publishing is manual. Check the intended audience before publishing any personal details. This standalone copy does not include the original hosting service’s sign-in controls.

1. Under **Settings → Pages**, choose **GitHub Actions** as the source.
2. Open **Actions → Publish Birthday Exhibition → Run workflow** and run it on the main branch.
3. Open the Pages URL shown by the completed deployment. Repeat the workflow after updates.

The relative asset paths work under a repository subdirectory or at the domain root. No repository name needs to be hardcoded.

## Build or host elsewhere

```sh
npm run build
npm run preview
```

Serve the contents of `dist/` on a static web host. Keep `keepsake.html` alongside `index.html` so the Save HTML button can load the template. The generated output and installed dependencies are excluded from version control.

## Project map

- `src/Prologue.jsx` contains the intro dialogue, countdown and surprise.
- `src/art/Pup.jsx` draws Biscuit and the gift.
- `src/App.jsx` coordinates rooms, preferences and replay.
- `src/Cover.jsx` and `src/art/ribbon.js` control the cover and 3D sculpture.
- `src/Rooms.jsx` and `src/art/stamps.jsx` implement the typography, wishes and letter.
- `src/Final.jsx` implements the print workshop, freehand drawing, PNG export and finale.
- `src/components/Controls.jsx` contains the index, sound and personalization form.
- `src/styles/` contains the layouts and responsive rules.
- `scripts/keepsake.mjs` and `src/gift.js` build and customize the offline edition.
- `public/` includes the soundtrack, favicon and font license notices.
- `DESIGN.md` records the design and browser checks for this edition.

The intro adapts [fajarghifar/happybirthday](https://github.com/fajarghifar/happybirthday) under the MIT license. Keep `public/licenses/happybirthday.txt` when redistributing this project.

See the [Vite deployment guide](https://vite.dev/guide/static-deploy.html) and [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) for hosting details.
