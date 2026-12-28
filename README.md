# Phạm Nhật Thắng — Portfolio

[View the live portfolio ↗](https://pham-nhat-thang.vercel.app/)

A bilingual, static portfolio with six interactive case studies, led by [PBL6 · INNOIR Streetwear](https://pham-nhat-thang.vercel.app/project.html?project=innoir). Open index.html in a browser. The site uses local assets and has no build step or external runtime dependencies.

The portrait sways gently in the breeze. Drag and release it with a mouse or a finger. A quick flick carries more momentum than holding the frame before letting go. You can also tap the frame or focus it and use the arrow keys. Escape stops the swing until the next interaction. Reduced motion allows direct dragging and keeps the portrait still on release.

The cord, frame and tassel share a physics simulation in pendant.js. The moonlight and sunset palettes for the ornaments are in experience.css. The matching interface colors are in style.css.

## Editing

The gallery opens with two full-width projects, followed by a two-column grid. It stacks on small screens. The river is a continuous decorative background. Its route is measured across the gallery in experience.js, independently of individual project cards. Use the sun or moon in the header to switch the lighting while scrolling.

The three-second introduction runs once per tab on the first unanchored visit. Replay it from the hero or [open the intro directly](https://pham-nhat-thang.vercel.app/?intro=1). Reduced motion skips the opening. The scrolling landscapes and opening share the procedural artwork in hue.js. The entire transition runs on the introDuration timeline in experience.js.

- Edit the introduction and contact links in index.html. The default text is English. Vietnamese translations use data-vi.
- Edit the skill cards and interactive project diagrams in architecture.js. The technology rail uses the icons in app.js.
- Edit project descriptions, contribution periods and technical decisions in projects.js. English comes first in each translation pair. Each project has a detail page at `project.html?project=<id>`. Public projects link to selected commits.
- Edit the interactive previews in mockups.js. The examples run locally with sample data. The contact form opens an email draft in the visitor’s mail app.
- Update layout and color tokens in style.css. The page transitions, scene controls and scroll effects are in experience.js and experience.css. Serve the site over HTTP or HTTPS to preview cross-document transitions in supporting browsers.

## Publishing

Publish this directory as a static site. Keep index.html in the repository root. For GitHub Pages, select the branch containing these files and use the root directory. For Vercel, use the static site preset with no build command.

## Assets

- Original night illustration inspired by Huế and original monogram and T-shirt illustration.
- Technology icons from [Devicon](https://github.com/devicons/devicon). The license is in assets/icons/LICENSE.txt.
- Product photo from [Gói Huế](https://github.com/ThangPham1301/TM-T/blob/663ecb95d231fbcba1f2538ad64ce3ab42eaae90/apps/web/public/images/heritage/photos/hero-studio.jpg).
- Manrope and Lora variable fonts distributed via Fontsource. SIL Open Font License notices are in assets/fonts.
