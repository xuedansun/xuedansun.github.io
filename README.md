# Xuedan Sun — academic homepage

Personal academic site for Xuedan Sun (孙雪丹), Associate Research Professor at the
Division of Life Sciences and Medicine, University of Science and Technology of China.

Research focus: G-quadruplex and other non-B DNA structures in cancer transcription,
replication stress and immune response.

## What is here

```
index.html          the whole page, Chinese and English in the same file
styles.css          all styling; no framework, no build step
main.js             language toggle (persists the choice in localStorage)
assets/
  papers/           first-page thumbnails of the publications
  fonts/            self-hosted Newsreader and IBM Plex Sans (woff2)
  g4-quadruplex-plate.png   structure plate, recoloured from a public PDB 1KF1 render
  g4-tetrad.svg     generated G-tetrad stack diagram
  ustc-emblem.svg   university emblem
```

Published with GitHub Pages from this repository's default branch.

## Editing the text

Both languages live side by side in `index.html`. An element styled `class="zh"`
shows in Chinese mode, `class="en"` in English mode; the toggle only flips
`<html data-lang>`.

To change a sentence, edit the matching `.zh` and `.en` element together. No build
or deploy step is needed beyond committing to the branch.

## Credits

- Structure plate: public PyMOL rendering of PDB 1KF1 by Thomas Splettstoesser,
  CC BY-SA 3.0, recoloured to the site palette.
- Paper thumbnails: first pages of the author's own articles, used as identification.
- The university emblem belongs to USTC.
