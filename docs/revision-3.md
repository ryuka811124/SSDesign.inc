# Revision 3 (2026-12-28)

- **Figure:** no blinking. Breathing, weight shift, head, hair and hand movement are larger. Amounts are the numbers in `LivingFigure.tsx` (pixels of the source photo).
- **Header:** navy bar, clear over the first view until scrolling. Bilingual labels, a slanted marker that glides between items, a full-width service panel with pictures, and a contact block flush with the screen edge.
- **Buttons:** `Button` and `ActionButton` share one slanted plate. Two planes sweep across on hover. `StrokeLink` was removed.
- **Hover:** pictures use `HoverVeil` (slow zoom, veil, self-drawing frame, slanted tag). Full-width rows use `.sweep`, text links `.link-line`. Keyboard focus shows the same effects.
- **Emblem:** `public/images/brand/speed-stick-logo.svg`, a vector redraw of the sticker on ssdgn.info. Traced from `footer_logo_new.jpg` on the same server, the flat version of the image above SAPPORO OFFICE. Used on the contact page.
- **Icons:** `favicon.ico`, `icon.svg` and `apple-icon.png` all show the whole emblem (`speed-stick-logo.svg`), as requested after revision 3. The emblem also sits left of the wordmark in the header, mobile menu and footer.
