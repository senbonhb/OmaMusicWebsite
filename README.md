# omamusic.org

The one-page website for [OmaMusic](https://github.com/senbonhb/OmaMusic), built with
Next.js and exported as static files.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static files in out/
```

**Vercel:** import this folder as a project (the Next.js preset needs no settings), then add
`omamusic.org` under the project's Domains.

**New release:** change `VERSION` in `app/page.tsx`; the download links follow it. Check the
file names against the release, and the "New in" section against its notes.

**Comparison table:** other players change. Re-check each against its own pages and update the
versions and the date under the table.

The screenshots in `public/shots/` are of the 3.0 window at 2240×1400 and show invented artists,
songs and lyrics with drawn covers. `app/opengraph-image.png` is made from the albums one.
`app/Opening.tsx` is a port of the app's `gui/src/intro.rs`; the fonts' licence is in `app/fonts/`.
