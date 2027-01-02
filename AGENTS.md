# Working on this site

This is Jeya Vardhan's portfolio: an Astro site, deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`. Most requests will be
"add this project", "add this blog post" or "move X up". Those are content
changes: edit Markdown, images and `src/site.ts` only.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Once, after cloning |
| `npm run dev` | Local preview at http://localhost:4321/ |
| `npm run check` | Type-check and build. **Must pass before every commit.** |

## Where things live

| What | Where |
| --- | --- |
| A project | `src/content/projects/<slug>/` — one folder per project |
| Its text | `src/content/projects/<slug>/index.md` |
| Its cover | `src/content/projects/<slug>/cover.png` or `cover.jpg` (a real photo, screenshot or render from the project) |
| Its diagram | `src/content/projects/<slug>/diagram.svg` (optional, animated, shown as "Fig. 1") |
| Its extra images | same folder, listed under `gallery:` |
| Its model (hardware: the thing itself, at the top of its page) | `model.png` in the same folder, under `model:` |
| A blog post | `src/content/blog/<slug>.md` |
| Its picture | `src/assets/blog/<slug>.jpg` (or .png, .webp) |
| Blog home page picture | `src/assets/blog/desk.jpg` |
| Look of the blog and project pages | `src/styles/blog.css`, `src/components/Poster.astro`, `src/components/BlogList.astro` |
| "About me" at the top of the home page | `src/content/about.md`; words between `*asterisks*` are printed darker on the home page and in italics on About |
| Letters breaking into blocks when selected (home page) | `src/scripts/select.ts`, colours `--sel-*` in `src/styles/global.css` |
| "About me" on the home page, written out word by word | `src/components/BioSearch.astro`; the words come from `about.md`, the tags it fetches from the projects (not the AR and VR ones). The name above it is `heroName` in `src/site.ts` |
| Small symbols (drawn on a 7 by 7 grid) | `src/lib/glyph.ts` (the drawings), `src/components/Glyph.astro` (colour and movement). The three large home page projects pick theirs in `Feature.astro` |
| Highlighter colours, one set for each theme | `--mk-*` in `src/styles/global.css` |
| About text drawn in along guide lines | `src/components/Blueprint.astro` |
| The drawing of Jeya beside the words (home page only) | `src/components/Me.astro`; `src/assets/me/me.webp` (still) and `me.mp4` (colour on the left half, matte on the right). The other side of its card is the mark |
| Projects page pictures, one per tab | `src/assets/projects/`: `home.jpg` (all), `users.jpg` + `users.mp4` (real users), `hardware.jpg`, `software.jpg` |
| A photo of Jeya (not shown anywhere yet; the file is a placeholder) | `src/assets/portrait.jpg` |
| Inspiration wall | `src/assets/inspiration/` (any .jpg/.png/.webp; sorted by file name, Z to A) |
| Name, email, phone, links, "Now" line, "On the bench" text, footer art credit | `src/site.ts` |
| "Contact me", at the bottom of every page (a grid of ways, each with a symbol; a large symbol re-forms to match the one pointed at; the email square copies the address) | `src/components/Footer.astro`; "Book a call" is `call` in `src/site.ts`, the Linklee page is `links` |
| "BY Jey", the head of the footer on About and Gallery | `src/components/FooterBy.astro`: the languages and the pictures |
| Opening screen of the home page | `src/components/Opening.astro`; the figure is `src/lib/openingFigure.mjs`; its two words are `opening` in `src/site.ts` |
| The hand-drawn "JE / YA" mark (opening screen; the home button on every page; the back of the drawing's card) | `src/lib/mark.mjs` |
| "On the bench" drawing (the CanSat) | `src/components/CanSat.astro` (hand-written animated SVG on graph paper). Not on the home page at the moment |
| The print wall on `/gallery/` | `src/components/Gallery.astro`: which pictures sit where, and the three lines of text. Screenshots of the projects' own sites for it are in `src/assets/wall/` |
| Photos for the wall | `src/assets/gallery/` (any .jpg/.png/.webp). They take the places of the rectangular project pictures, newest name first; the rest are printed below |
| The About page | `src/pages/about.astro` (experience, tools, achievements, the desk photo); its two small lines are `src/content/about.md` |
| The small moving drawings beside each job and tool group | `src/components/Logo.astro`: one per name, drawn for this site. A new job or group needs a new drawing there and its `logo:` in `about.astro` |
| Drawings you can play with (home page) | `src/components/figures/`, all built on `src/scripts/stage.ts` |
| A project's home page clip | `src/content/projects/<slug>/clip.mp4`, with its first frame as `clip.jpg` |
| The link preview (the card shown when the address is shared) | `public/og.png`, 1200×630 |
| Engravings (home hero, footer) | `src/assets/art/hero.jpg`, `footer.jpg` |
| The moving footers | `src/assets/footer/blog.*` (cat and duck, on blog pages) and `projects.*` (water wheel, on project pages): a silent `.mp4` painted on white paper, its first frame as `.jpg`, and 960×540 `-small.mp4` and `-small.jpg` copies for phones (remake them when the big ones change). Drawn by `src/scripts/scene.ts`. The `.m4a` files beside them are not played any more |
| Links that leave the site open in a new tab | `src/scripts/links.ts` |
| The top edge of the other pages' footer | the engraving's own waves: `src/assets/art/footer-edge.png` and `footer-edge-dark.png`, cut by `node scripts/footer-edge.cjs` along a line traced on `footer.jpg` (a new picture needs a new line) |
| Colours and fonts | `src/styles/global.css` |
| The top bar: the mark, the bar of names with its sliding blue block, the sun and moon, the hopping rocket | `src/components/Header.astro` |
| Templates to copy | `templates/project/`, `templates/blog-post.md` |

## Adding a project

1. Copy `templates/project/` to `src/content/projects/<slug>/`. The slug is
   lowercase-with-dashes and becomes `/projects/<slug>/`.
2. Fill the frontmatter in `index.md` (fields below). Delete the comments.
3. Cover image: Jeya supplies the real picture. Save it as `cover.png` (or .jpg,
   updating `cover:`) in the folder and resize it to 1600×1000 if needed. Until
   then, keep the placeholder cover. Never invent screenshots or mock-ups.
4. Write a short brief from Jeya's notes (see Voice): two short paragraphs,
   about 60 words, saying what it is and what it does. No status words such as
   ongoing, shipped or working: Jeya asked for them to go. No headings, lists or
   tables. The project's own site and repository do the explaining.
5. `npm run check`, then commit as `Add project: <title>` and push to `main`.

### Project fields

| Field | Required | Meaning |
| --- | --- | --- |
| `title` | yes | Short name, 1–4 words |
| `summary` | yes | One sentence. Shown under the title everywhere |
| `date` | yes | `YYYY-MM-DD`. Start or ship date |
| `side` | yes | `software`, `hardware` or `both` |
| `featured` | no | `true` makes it one of the large projects on the home page (first 3 by `order`) |
| `realUsers` | no | `true` when people other than Jeya use it. It shows under "real users" on the projects page |
| `users` | no | `{ count: 17 }`, or `{ count: 3, unit: restaurants, paid: true }`: how many use it, shown large on its page, in the list and on its home card. A range goes in quotes (`"50–70"`). Only a number Jeya gave you |
| `order` | no | Position, lower first, across the whole site. Default 100 |
| `tags` | no | Languages, boards, frameworks |
| `repo`, `demo` | no | Full URLs. `demo` is the project's live site |
| `cover` | no | `./cover.png` |
| `gallery` | no | `- { src: ./file.png, caption: "..." }` entries |
| `specs` | no | 3 `{ label, value }` facts. Only numbers Jeya gave you or the repo shows |
| `model` | no | `{ src: ./model.png, alt: "..." }`: the thing on a clear background, shown with no frame. Add `onWhite: true` for a render on white |
| `home` | no | How it looks when it is one of the large home page projects (below) |
| `draft` | no | `true` hides it |

### The `home` block

Only the three featured projects on the home page use it. Without it the cover
is shown. Every field is optional:

- `picture`: a picture to use instead of the cover. A render on white is
  blended into the paper, so keep its background pure white.
- `clip`: `./clip.jpg`, the first frame of `clip.mp4` in the same folder. Keep
  clips silent and about 1 MB. A very wide clip gets its own row.
- `figure`: a drawing from `src/components/figures/` (only `jam-map` so far).
- `stat`: `{ value, label }`, one number from the project's own results.
- `caption`: say it when something is a simulation.

### Pictures

- Software: `cover` is the home screen of the project's site or app. Where the
  site opens on text, use its best live figure.
- Hardware: `cover` is a picture of the model on white, and `model` is the same
  thing cut out. Capture them from the project's own 3D viewer or CAD.
- A project page shows one thing under the words: the first `gallery` image, or
  if there is none, `diagram.svg`.

### Which side

- `software`: no physical build (shells, ML models, apps, XR, servers).
- `hardware`: mainly a physical build (robots, wearables, vehicles).
- `both`: real firmware or software **and** a real physical build, where both
  matter (e.g. STM32 telemetry).

This only sets the small "SW", "HW" or "SW + HW" label. All projects are in one
list; there is no separate software or hardware section. When unsure, ask.

### Diagrams

`diagram.svg` files are plain, still block diagrams, read top to bottom: square
boxes, straight arrows, sentence-case labels, real values and equations from the
project's own code. No animation, gradients, ornaments or drawn hardware. Make
the viewBox 400 wide and as tall as needed, with `class="dg dgb"`, and copy the
`<style>` block from an existing one (`dg-t` box titles, `dg-s` notes, `dg-c`
code and equations, `dg-box`, `dg-ln`, `dg-fc` arrow heads, `dg-dash` a device
outline) so it also renders as a plain image. Keep 6 units clear between text
and box edges, and look at it at phone width before committing.

### Reordering

- "Move X to the top": give X an `order` lower than the current lowest.
  Renumber others only if needed to keep the rest in the same order.
- "Feature X" / "take X off the home page": set `featured`.
- Only 3 featured projects show; if a fourth is featured, tell Jeya which one
  dropped off.

## Adding a blog post

1. Copy `templates/blog-post.md` to `src/content/blog/<slug>.md`. It becomes
   `/blog/<slug>/`. Never change the slug of a published post: people have the link.
2. Fill `title`, `summary`, `date`, `tags` and `hook`. The hook is the big
   lowercase line on the cover: 3–7 plain words. The site prints a dash after
   the first word by itself. Without a hook the title is used up to its colon.
3. Save the picture as `src/assets/blog/<slug>.jpg` (or .png, .webp). Same name
   as the post, nothing else to set. Wide pictures fit best: it is cropped to
   about 2.2:1 around the middle, at least 1600 px wide. The four colour squares
   are taken from it, and it becomes the post's share image. Describe it in
   `pictureAlt`. If an artist signed it, crop so the signature stays visible.
   Without a picture the post shows `desk.jpg`. A short silent loop can play on
   the cover: save it as `<slug>.mp4` in the same shape, and its first frame as
   the picture.
4. Body from Jeya's text. Fix spelling and grammar; do not change the meaning
   or add claims. Use `##` headings, fenced code blocks with a language,
   tables where they help. A `---` line prints as the short black dash. Link
   sources where a claim comes from somewhere else. A chart or diagram in a post
   is a `<figure class="fg">` holding a 400 wide SVG and a `<figcaption>`, with
   no blank lines inside; its classes (`fg-box`, `fg-ln`, `fg-bar`...) are in
   `blog.css`.
5. `npm run check`, commit as `Add blog post: <title>`, push.

The blog home page uses `src/assets/blog/desk.jpg`.

## Inspiration photos

Drop images into `src/assets/inspiration/`. Name them `YYYY-MM-DD-something.jpg`
so the newest appear first. Delete the `placeholder-*.jpg` files once there are
real ones. Commit as `Add inspiration`.

## Voice

- Write as Jeya, first person, plain words, short sentences, real numbers.
- Don't mention a university, degree or year of study anywhere.
- Never use: verified, inspectable, first principles, production-grade,
  cutting-edge, seamless, robust, leverage, zero-latency, passionate,
  "engineered" as a boast.
- No invented facts. Numbers, dates, test counts and claims come from Jeya's
  notes or the repository. If something is missing, ask.
- Summaries are one sentence.

## Design rules (for anyone changing the look)

- One home page for everyone. The Light / Dark switch in the header changes
  colours only, never what is shown. Light is the default.
- Light: linen `#ece9e1` paper with a woven texture (`--tex`), slate blue `#2f3d66` for headings and the
  engravings, near-black text. Dark: black `#07080c` paper with the
  same engravings printed in cobalt. The page keeps one background from top to
  bottom: no dark or inverted bands, apart from the footer pictures. Only the Inspiration page is a dark room.
  No other colours, except inside project pictures and clips, on the About
  page's charcoal and red, and on the gallery's cream and ink sheet.
- Engravings are plain black-on-white greyscale images; CSS blend modes turn
  them blue (`.art` in `src/styles/global.css`). To swap one, use a public-domain
  (or CC BY, credited) engraving or aquatint: calm scenery (coast, hills,
  trees) with a quiet sky for the text, not objects or diagrams. Convert it to greyscale, fade its top edge to
  white, and update its credit in `src/site.ts`.
- The home page's text is set plain in Inter Tight, after zoubkoff.xyz, a
  site Jeya likes: Jeya found the large Times wording unnecessary. Only the
  name is in Instrument Serif. The Projects and Blog headings and the menu are
  in the plain face of "Contact me", and the headings are large: Jeya did not
  like them small. No "Now" line or arrow under the words, and no project
  pictures at the top: Jeya does not want a software visitor to read it as a
  robot builder's page. Elsewhere: Instrument Serif for
  headings, Inter Tight for text, IBM Plex Mono for small uppercase labels.
- Square corners, hairline rules, no shadows on page elements, no vertical
  bars between words.
- The home page opens with a red poster that follows a reference Jeya chose.
  It waits until the reader presses Enter. It shows once per visit and is left
  out for links to a section; `?intro` shows it again. With reduced motion it
  is a still picture with the same button. Its colours stay the same in dark
  mode.
- The engraving at the top of the home page is shown whole, never cropped,
  with the words in its sky. Carrying the painting on down the page (water,
  shores, a join into the footer) was tried and taken off again: Jeya asked for
  that, since the scene pictures it needed could not be made.
- "About me" is at the top of the home page. `/about/` is the longer page, after
  a poster Jeya chose: charcoal squared paper in both themes, a centred headline
  that mixes a red italic serif with tight white letters, the two sentences of
  the bio small and staggered, one wide photo, a line of small capitals, then
  experience, tools and results in IBM Plex Mono with a few Japanese words, and
  the JE/YA mark as a signature. Each job and each tool group has its own small
  line drawing that moves when first seen and when pointed at, never in a loop.
  They are our own marks, not the logos of Python, ROS and the rest. Jobs run
  down a line, tools sit in four cells with one tag each. Experience there is only what Jeya confirmed, and no job is made to
  sound bigger than it was.
- The top of the home page is the name (Jeyavardhan Lekkala, in Instrument
  Serif), the two sentences at 16px in a quiet ink with the stressed phrases
  darker, and "About me", with the drawing standing beside them and about as
  tall, centred as a pair. On phones the words run round the drawing. The
  engraving is large and comes up behind the words, its sky fading into the
  page: Jeya wants it to merge with the site, never to read as a band or strip.
  No highlighter marks or boxes on the name, the bio or the headings.
- The words are written the way a model writes them, in about three seconds:
  a question is typed, three project tags are fetched, and each word settles
  out of small blocks, with thin lines back to earlier words and, before a
  stressed phrase, the other words it might have been. They are never spread
  about the screen: Jeya did not want that. It plays once a visit, a tap skips
  it and "Write it again" replays it. No scores or numbers that look measured.
  With reduced motion the words are simply there.
- Selecting text on the home page breaks the letters into small blocks for a
  moment, between two handles, in the site's colours (after zoubkoff.xyz, drawn
  our own way). With reduced motion the selection is only tinted.
- Highlights are calm and differ by theme: warm sand and a slate wash on linen,
  deep slate and cobalt tints on black. Never bright yellow or electric blue.
- The About page's text follows another: thin guide lines draw round it and a
  solid block runs along each line, red over the stressed words, leaving the
  words behind. It keeps that page's fonts.
- The projects page is centred, not the blog's poster: the headline and one
  sentence, the picture, then one bar of four filters (all, real users,
  hardware, software, each with its count; the chosen one is filled) and the
  list. Everything starts and ends on a line of the squared paper: 16 squares
  across, 9 on a phone. Keep it that bare. Each filter has its own picture, in
  about the blog's 2.2:1 frame. `?show=hardware` opens on one.
- A project's website and code buttons sit just under its picture, once, on
  the same left edge as the title; "All projects" (the way back) is at the top.
  Blog posts have "All posts" in the same place. No "Archive by" line anywhere,
  and no next arrow at the top of a project or post: "next" is at the bottom.
  The blog home keeps its arrow down to the posts.
- A project page is meant to be read in under a minute: cover or model, a short
  brief, the buttons, three facts and one picture.
- Home shows three large projects, kept compact; the rest open as pictures
  with "Show more", and a button leads to `/projects/`.
- Home only introduces the blog: one sentence, a button to `/blog/` and a strip
  of post pictures that opens on hover (a plain list on touch screens).
- The gallery, `/gallery/`, is one printed poster, after a reference Jeya
  chose: cream paper, a grid of squares and three short lines of bold capitals.
  The pictures are sharp and in colour: Jeya asked for the dot printing and the
  speckle to go. They arrive when scrolled to, drift inside their squares, lean
  towards the pointer with their names, and grow out of their square when
  opened. A print holding several pictures flips through them under the
  pointer. With a mouse, prints can be dragged and the empty paper takes a
  highlighter trail; "Shuffle the wall" moves them all. No pictures from the AR
  or VR projects: Jeya asked for them to stay off. In dark mode the sheet is
  dark.
- The blog has its own look, copied from one reference poster Jeya chose: white
  squared paper, near-black olive ink, Inter Tight for everything, corner marks
  and short black dashes. The project pages use the same look. `Poster.astro`
  holds the measured positions; don't move them. Every post uses the same
  layout. No engravings or blue there.
- The small symbols are squares and rounded shapes of our own, in the manner of
  a site Jeya liked (zoubkoff.xyz). Beside headings they move now and then while
  on screen; in filters and "Contact me" only when pointed at.
- Drawings and the gallery move when the reader moves (pointer, scroll, first
  view), not in a loop. Clips play only on screen and have a pause button, except the café loop on the projects page.
  With reduced motion on, nothing moves by itself.
- The drawing plays its 5
  second clip once when it comes into view, and again on hover. Once a visit
  (and on reload) it then turns itself over to the JE/YA mark and back, so the
  reader knows it can. A click or tap turns it over like a card, the mark writes
  itself out, and another turns it back. No card is drawn on either side: the
  mark is wider than the drawing and sits straight on the page. It never loops, and it is not used on the opening screen
  or the link preview. It is on the home page only: Jeya asked for it not to be
  repeated on About or in the gallery.
- Every page ends with "Contact me": "Book a call" first, then email, and a
  two-column grid of every way to reach Jeya, drawn with hairlines only. The words sit straight on the footer picture,
  with no box or band behind them, in light text in either theme. Every footer's
  top edge is uneven and made of its own picture, never a straight fade.
  On most pages that picture is the engraving printed as a night sea, and its
  top edge is the picture's own wave crests, dissolving into the paper stroke by
  stroke. Jeya asked for it to merge that way: no drawn curls, no straight
  cut. On blog and project pages it is a video Jeya made: the
  white paper is cut away as it plays, so the leaves are the edge and the page
  shows between them. The leaves are shaded under the words, and the middle is
  left to the cat, the duck or the wheel.
- About and Gallery end differently, after a reference Jeya chose: black, with
  a huge "BY" and a rounded frame in which "Jey" is written in one language
  after another, cut with project pictures. Its top edge is a ragged row of
  squares. It turns over only while on screen and holds still under the pointer;
  a click moves it on. Jeya asked for this one to cycle. With reduced motion it
  stays on "Jey".
- The site is silent. Jeya asked for the sound switch to be removed.
- Buttons are the white label cell with a cobalt square holding an arrow drawn
  in the same hand as the JE/YA mark (`Btn.astro`); it points up and out for
  links that leave the site.
- The top bar is the mark on the left, the four names in one hairline bar in the
  middle (each with its own small symbol, in the plain face), and a sun or moon
  on the right. A blue block lies under the current page and slides to whatever
  is pointed at; a small rocket stands on the bar and hops along with it, and
  flies over from the page before. It moves only on those events, and with
  reduced motion nothing slides or flies. Jeya asked for the "/" marks to go.

## Keep it light on phones

- While the opening poster builds, the page behind it is not laid out
  (`op-laid` in `Opening.astro`). Scripts there must not measure it
  before Enter.
- Videos and WebGL start late: the footer when it is near, the drawing after
  the page has loaded, home clips after the opening poster has gone.
- Don't animate masks or use fixed backgrounds on touch screens; both repaint
  on every scroll.
- Don't put `content-visibility` round a picture that blends into the page
  (the rocket on the home page): it boxes it off and its white shows.

## Don't

- Don't change components, layouts or styles when the request is content only.
- Don't add dependencies for content changes.
- Don't rewrite git history or force-push.
- Don't put the STM32 bench-test video, or pictures taken from it, on the site.
  Jeya doesn't like how it looks.
