ai0o0.app — redesign, working files
===================================

FILES
  index.html    the whole page (rail, top bar, hero, 02 work, 03 stack,
                04 background, 05 contact + footer). One page, no build step.
  styles.css    every style. Design tokens are the :root block at the top.
  script.js     EN/AR toggle, project filters, mobile menu. No dependencies.
  fonts/        22 self-hosted woff2 files + fonts.css (Google Fonts, OFL).
                Self-hosted so the page has no external requests and no
                font flash, and so it works offline and behind a firewall.

OPEN IT
  Double-click index.html. Keep the fonts/ folder next to it or the
  type falls back to system fonts.

DEPLOY
  Upload the contents of this folder to any static host (Netlify drop,
  Vercel, GitHub Pages, Cloudflare Pages, or his current host). There is
  nothing to build and nothing to configure. Point ai0o0.app at it.

EDITING
  Text lives in index.html. Every translatable string carries its Arabic
  in a data-ar (plain text) or data-ar-html (markup) attribute on the same
  element. English is the element's own content. To change a sentence,
  change both the content and its data-ar attribute.
  Projects are the <li class="row"> blocks inside #work; the filter
  categories on each row are the data-cat attribute.
  Colours, type scale, spacing and the rail width are all in :root in
  styles.css. Change them there, not in the individual rules.

WHAT IS REAL vs PLACEHOLDER
  All content is his: nine projects with their real GitHub links, the
  three traineeships with their real dates, education, GPA, stack and
  contact details, taken from the data on ai0o0.app.
  No images of him and no project screenshots exist on the current site,
  so none were invented. The hero visual is drawn in CSS.
  The contact form on the old site posts nowhere; it was replaced with a
  direct mailto.
