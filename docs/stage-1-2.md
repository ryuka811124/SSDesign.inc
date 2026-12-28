# Stages 1 and 2: content inventory and design foundation

Checked against the live site (https://ssdgn.info/) on 2026-12-28 and the earlier analysis in
`JP_Projects/CW-ss-design-ssdgn-renewal`.

## Sitemap

| New route | Existing source | Notes |
|---|---|---|
| `/` | `/` | |
| `/service` | none (404 today) | New overview page |
| `/web` | `/web` | 7 projects with client, industry and production period |
| `/tirasi` | `/tirasi` | 3 public projects |
| `/kanban` | `/kanban` | 3 projects |
| `/system` | `/system` | 2 in-house products: SOTODASHIくん, OTEATEKUN |
| `/interior` | `/archives/design` | 12 projects, photographs only, no descriptions |
| `/how-to-use` | none (menu links to `/payment01`, which is 404) | No content exists |
| `/company` | `/company` | |
| `/news`, `/news/[slug]` | `/news` | 10 entries, all from 2022 |
| `/contact` | `/contact` | |
| `/privacy` | `/privacy` | Full text exists |

At launch, `/archives/design` and its project pages need redirects to `/interior`.

## Verified company facts

- 株式会社SPEED STICK DESIGNS
- 北海道札幌市厚別区南6丁目14番3号
- 資本金 2,220,000円
- 主要事業: Webコンサルティング事業、広告代理事業、内装デザイン

Not published anywhere, so not used: telephone, postal code, founding year, representative, staff count.

## Decisions

- **NEWS and INFORMATION** both open `/news` on the existing site. They become one section, NEWS.
- **MY PAGE**: superseded by `docs/revision-4.md`. At first it linked to `https://ssdgn.info/login`. No login is built here. If this
  site replaces ssdgn.info on the same domain, that WordPress login needs a new address first.
- **Video production** has no real page (`/movie` holds dummy text). It is mentioned in the service text only.
- **Hokkaido Prion sticker** is commented out on the live `/tirasi` page, so it is not shown.
- **CONTACT** appears once in the desktop header, as the button.

## Existing images (renewal folder, `assets/img`)

| Files | Use |
|---|---|
| `int_*` (13) | Interior page, Selected Works, Introduction |
| `web1`–`web7` | Web page, in the order listed on `/web` |
| `flyer1`, `flyer2`, `flyer4` | Beast, Buyers Box, KuLaBel menu |
| `sign1`–`sign3` | KuLaBel, Break Out, Powerful Trade Center |
| `system1`, `system2` | SOTODASHIくん, OTEATEKUN |
| `logo_footer` | Photograph of logo stickers; not usable as a logo file |

`int_bar`, `int_blue`, `int_store` and `int_wood2` are 360–567px wide: small placements only.

## Design tokens (`src/app/globals.css`)

- Color: the brief's palette. `#777777` reaches only 4.1:1 on off-white, so small secondary text uses `#595959`.
- Type: Manrope (English), Noto Sans JP (Japanese), all display sizes fluid with `clamp()`.
- Shape: square corners, hairlines, no shadows.
- Logo: typographic wordmark divided by a slanted "stick", a stand-in until artwork is supplied.

## Needed from the company

1. Original logo file (SVG or AI).
2. The real client workflow, before the five proposed steps are published.
3. Permission to show client names and works on the new site.
4. Any news after July 2022.
5. Content for HOW TO USE, or a decision to drop it.
6. Address that receives inquiries, and the mail service to send through.
7. A hero image at about twice the size. The figure is 820 × 881px and is slightly soft on high-density screens.
8. Office photograph (none exists).
