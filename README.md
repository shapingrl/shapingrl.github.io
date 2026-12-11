# R3P2: Rethinking Resets for Robot Policy Post-Training (project page)

Static page, no build step: `index.html` and `style.css`. Math is rendered with KaTeX from cdnjs.

## Layout
- **Teaser:** `media/teaser.webp` (PDF: `media/teaser.pdf`, social preview: `media/teaser_og.jpg`).
- **Results:** `media/results_six.png` (six gripper tasks, OGPO + DSRL-NA) and `media/results_allegro.png`.
- **Why (math):** equations are written inline in `index.html` as `\( ... \)` and `\[ ... \]`.
- **Reset-bank viewer:** `media/banks/<embodiment>_<task>_{demo,omni}.webp`, cropped from `resets_v2/*/*/*_overview.jpg`.
- **Real robot:** `media/realworld.jpg`.

## Updating a result
Replace the PNG in `media/` (keep the file name) and edit the takeaways list next to it in `index.html`.

## Publish
`git add -A && git commit -m "..." && git push`
