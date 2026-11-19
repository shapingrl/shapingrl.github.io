# Shaping RL Post-Training from Human Videos: project page

Static site, no build step: `index.html`, `style.css` (shared look with the counterfactual-study page), `app.js`.

## Updating as results come in
- **Baseline plots:** drop new images in `media/` and copy the `<figure class="card plot">` block in `index.html` (section `#baselines`) for each one.
- **Tasks:** edit the `TASKS` list at the top of `app.js`; clips are `media/tasks/<key>_fr3.mp4` and `<key>_mano.mp4` (with a `.jpg` poster each).
- **Links:** Paper and Code are marked "soon" (`data-todo`). Replace `href="#"`, remove `soon` from the class and the `<span>soon</span>`.
- **Teaser:** replace `media/teaser.mp4` and `media/teaser.jpg`.

## Publish on GitHub Pages
Create a repo (e.g. an organization `<name>` with repo `<name>.github.io`), push this folder, then Settings → Pages → `main` / `(root)`.
