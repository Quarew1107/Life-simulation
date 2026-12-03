# Putting the game on a website (PL-16)

The game is already a website: plain HTML and JavaScript that runs in the browser, with no server and no accounts.
Saves are files the player downloads, and only small settings (language, volume, speed) stay in the browser.
To publish it, you build a clean copy in `dist/` and upload that folder. Your own project folder is not changed.

## 1. Build

```powershell
python tools/build-site.py
```

This takes about 20 seconds and needs ffmpeg for the music. Without ffmpeg, add `--no-music` to copy the music
as it is. The script:

- copies only what a player needs: the page, its scripts and stylesheet, the other languages, the fonts, the
  sounds and the licence;
- saves the art as `.png` pictures next to their scripts, so browsers can cache them;
- makes web-sized copies of the music (128 kbit/s), about half the size;
- adds a version tag (`?v=<commit>`) to every file, so returning players get new files instead of old cached
  copies;
- **stops** if anything private or not for players would be copied: `Idea/`, `Prompt for later.txt`, docs, tests,
  tools, git files, or a file that git does not track. It also stops if a file looks like it holds a secret.
- ends with a size report.

Build from a committed state. The version then has no `-dirty` on the end.

Measured on Dec 3 2026:

| | Size |
|---|---|
| A player's first visit | 6.3 MB, sent as 3.9 MB compressed |
| Other languages (only when chosen) | 3.8 MB |
| Sounds (only when played) | 27 MB, was 52 MB |
| Largest file | 3.7 MB, a music track |

Cloudflare Pages allows up to 25 MiB per file, so every file fits.

## 2. Try it like a visitor

```powershell
python -m http.server 8767 --bind 127.0.0.1 --directory dist
```

Then open http://localhost:8767. Claude's preview pane has this as `life-sim-dist`. The `dist/` copy needs a web
server: opened as a file, browsers block the art pictures. The normal project folder still works as before,
including `Start Simulation.bat`.

## 3. Before publishing (owner's checklist)

- [ ] **Sound licences.** A public website may only use sounds you are allowed to share. Check where each file in
      `Sound effects/` came from. Replace or leave out any that you cannot share (build with them removed from the
      folder, or ask Claude to add an exclude list).
- [ ] The fonts are fine: Inter and Silkscreen are under the SIL Open Font License, and the licence text is in
      `assets/fonts/OFL.txt`.
- [ ] The end-of-run report still loads its fonts from Google Fonts. Changing that line would change the stored
      report check-values, so it needs your approval. Without the internet, the report uses system fonts.
- [ ] Publishing is your decision. Claude does not publish without your go-ahead.

## 4. Publish on Cloudflare Pages (free; works with a private GitHub repository)

You do this part yourself:

1. Create a Cloudflare account and choose **Workers & Pages**, then **Create**, then **Pages**, then **Upload
   assets**.
2. Name the project (it becomes `<name>.pages.dev`) and drag the **`dist` folder** in.
3. To update the site later, build again and upload the new `dist` as a new deployment. Old deployments stay
   available to roll back.

GitHub Pages also works, but it needs a paid GitHub plan for a private repository. Netlify works the same way:
drag the `dist` folder in.
