# Bible History Chart: design record

## Logo (2026-12-11)

Shortlist reviewed: A "Hinge" (timeline rows with a cross cut out, recommended), B "Lanes" (staggered rows; too close to generic Gantt icons), C "Streams". The owner chose **C, Streams**. Rejected earlier: a folded chart (read as the stock map icon), a "B" built from bars (lumpy), and two cross-from-bars variants (read as a ladder or a fishbone).

**Construction.** The mark was generated as vector art (Amp painter, SVG mode), not hand-drawn: three round-capped strokes, 104.5 units wide on a 1254-unit canvas. The centre stream is straight; the outer two bow out symmetrically and rejoin. One correction by eye: the outer streams sit 0.9 stroke from the centre instead of exactly 1.0, so the joined ends overlap and render as one band without hairline seams, while the round caps still show three streams.

**Lockup.** Mark height = 1.55 × the wordmark's cap height, centred on the caps; gap = 0.42 × mark height; clear space = 0.5 × mark height on all sides, inside the file's frame. Wordmark: Newsreader SemiBold, opsz 72, shaped with HarfBuzz (font kerning on), tracking −6/2000 em, outlined with fontTools. The site header (`index.html`) places `logo.svg` at 38 px tall (34 px on phones) with negative margins equal to its clear space, so the space overlaps the header padding.

**Why it fits.** Adams' 1871 chart draws nations as streams flowing side by side through time; the site's rows are those streams. The mark distils that into one form and avoids the category's open book.

**Files.** See the Logo section of `.agents/brand.md`. Build scripts (not shipped): `.amp/in/orb-backup/logo/build.py` and `final.py`.
