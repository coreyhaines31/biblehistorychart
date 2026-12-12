# Bible History Chart

A free, interactive timeline of 6,000 years of history, from Creation to today: the people, events, and books of the Bible side by side with Israel and Judah, the empires around them, world religions, and what was happening on every continent.

**Live at [biblehistorychart.org](https://biblehistorychart.org)**

![Bible History Chart](og.png)

It takes its idea from Sebastian Adams' *Synchronological Chart or Map of History* (1871), a long fold-out chart that runs the streams of nations in parallel through time. This version scrolls and zooms instead of folding.

## What it does

- Scroll or drag sideways through time; pinch, Ctrl/⌘ + scroll, or the − / + buttons zoom.
- Tap any bar or dot for details, Scripture references, a picture, a small map, and what else was happening at the same moment.
- Lines link family trees (Adam to Abraham, the kings of Judah) and connections across centuries, such as Ishmael and the rise of Islam.
- Guided tours walk through a story stop by stop.
- Search with ⌘K / Ctrl+K or `/`. Hide rows you don't need with one click.
- Choose an illustrated era, open Map with `M`, or use Split on larger screens to explore places alongside the chart. Choose a journey to play it stop by stop.
- Dashed outlines flag disputed dates. Open the details for alternative views.

No accounts, ads, or fees. Anonymous page analytics load through TracerKit.

## How it's built

Plain HTML, CSS, and JavaScript. There is no build step and no dependencies.

| File | Holds |
| --- | --- |
| `index.html` | The page, dialogs, and About text |
| `styles.css` | All styles |
| `app.js` | Layout, zoom, scrolling, details panel, search, tours |
| `data.js` | Rows, eras, events, people, books, and tours |
| `media.js` | Icons and picture credits |
| `maps.js` | Map outlines |
| `geography.js` | Illustrative terrain, approximate historical boundaries, and source notes |
| `eras.svg` | Original line drawings for the era navigator |

To run it locally, serve the folder with any static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

The [study library](https://biblehistorychart.org/library/) includes maps, family trees, timelines, comparisons, reference lists, interactive tools, and printable charts. The reading plan saves checked books in the current browser only.

Edit `data.js`, `tools/content/`, or the relevant generator under `tools/`, then run `node tools/build-pages.js` and commit the output. This replaces the generated article and library directories, `sitemap.xml`, and `pages.js`. The PDFs in `downloads/` are separate static assets. Run `node tools/check-pages.js` after rebuilding to check search metadata, structured data, and internal links.

Every push to `main` deploys biblehistorychart.org through Vercel. Files listed in `.vercelignore` stay in the repo but aren't published on the site.

## Sources and dates

Biblical dates follow a conservative chronology (Creation about 4000 BC, the Exodus about 1446 BC). Where scholars disagree, the item is marked ‡ and its details give the other views. Scripture links open the public-domain King James Version.

- Pictures: [Wikimedia Commons](https://commons.wikimedia.org/), including Gustave Doré's public-domain Bible engravings (1866). Each is public domain or under the Creative Commons license named in its credit.
- Icons: [Lucide](https://lucide.dev/), ISC license.
- Map outlines: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Logo wordmark: [Newsreader](https://github.com/productiontype/Newsreader), SIL Open Font License 1.1.
- Text: Inter and Source Serif 4, served locally from `fonts/` with their SIL Open Font licenses.

Corrections are welcome: open an issue with the item and a source.

## License

- **Code** (`index.html`, `styles.css`, `app.js`): [MIT](LICENSE).
- **Timeline content** (`data.js`: the dates, descriptions, and tours): [CC BY 4.0](LICENSE-CONTENT). Share and adapt it freely; credit "Bible History Chart (biblehistorychart.org)".
- **Pictures, icons, map outlines, and the font** keep their own licenses, listed under Sources above.
- **The name and logo** are not covered by either license.
