# Xuedan Sun — academic homepage

Personal academic site for Xuedan Sun (孙雪丹), Associate Research Professor at the
Division of Life Sciences and Medicine, University of Science and Technology of China.

Research focus: G-quadruplex and other non-B DNA/RNA structures in cancer
transcription, replication stress and immune response.

## Pages

```
index.html          home: hero, the G4 figure, three most recent papers
research.html       four research directions, with the research map
publications.html   all papers as cards, newest first
projects.html       grants, current and completed
background.html     education and positions
contact.html        email and address
styles.css          all styling; no framework, no build step
main.js             language toggle (persists the choice in localStorage)
assets/
  papers/           first-page thumbnails of the publications
  fonts/            self-hosted Newsreader and IBM Plex Sans (woff2)
  g4-quadruplex.gif    hero figure
  research-map-zh.webp / research-map-en.webp   research overview, per language
  ustc-emblem.svg   university emblem
```

Published with GitHub Pages from this repository's default branch.

## Editing

Every page is standalone HTML: the head, top bar and footer are repeated in each
file, so a page can be edited on its own with no build step.

Both languages live side by side in the markup. An element styled `class="zh"`
shows in Chinese mode, `class="en"` in English mode; the toggle only flips
`<html data-lang>`. To change a sentence, edit the matching `.zh` and `.en`
element together.

The palette is sampled from the research map: `--paper`, `--ink`, `--accent` and
friends are defined once at the top of `styles.css`.

## Credits

- Paper thumbnails: first pages of the author's own articles, used as identification.
- Research map and hero figure: made for this site.
- The university emblem belongs to USTC.
