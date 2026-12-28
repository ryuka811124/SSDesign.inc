# Revision 2 (2026-12-28)

## First view
- New photograph: `Assets/image/FV woman - laptop.png`, cut out as `public/images/hero/hero-presenter.png`.
- `LivingFigure.tsx` bends the photograph with a small WebGL shader: breathing, slight head and hand movement, blinking. It stops off screen, with the pause button, and with reduced motion. Without WebGL the still image shows.
- The movement is traced to this photograph. If the image is replaced, update the coordinates in the shader.
- `ServiceShape.tsx`: white front band with the number, then a coloured body that fades to transparent.

## Portfolio
- Images are smaller on every page that shows work (home, web, print, signs, system, interior, news, service, company).
- Web projects open the client's site in a new tab. Addresses come from ssdgn.info and live in `url` in `src/data/works.ts`.
- ブレークアウト様 has no link: ssdgn.info points to hotelsecret.host, now a parked domain. Add `url` when a new address is known.
- All 88 images were compared with ssdgn.info. All of them exist there, so none were removed.
