# Revision 1: first view, landing page and inner pages (2026-12-28)

This replaces the hero, palette and holding pages described in `stage-1-2.md`.

## First view
- Background: the original site's hexagon tunnel video (`Assets/original-fv-bg01.mp4`), re-encoded from
  16 MB to 3 MB. The movement is unchanged; the near-black green is graded to blue.
- Foreground: the woman in the grey suit, cut out from the supplied photograph.
- No site name in the first view. The wordmark stays in the white header bar above it.
- Five parallelograms introduce the services. The start is a clean slant; the end is a dry-brush stroke
  (`public/images/brush/brush-1.svg` to `brush-5.svg`).

## Landing page
Original order: first view, SERVICE, COMPANY, INFORMATION, CONTACT US, with the vertical titles, wide
photographs, fixed video and colour-block reveal. WORKS is added from the brief. The workflow section is
left out until the company confirms its real process.

## Inner pages
Content comes from ssdgn.info. Interior descriptions use the wording of its news entries. Spelling slips
were corrected, and the sign client shown as both 買取センター and トレードセンター is written トレードセンター.

- Interior projects show 6 or 7 photographs each; the original pages hold up to about 100.
- JZNK407, BIOS1215, フロンティア山鼻 and THE LANDSCAPE have no published description.
- BIOS1215, フロンティア山鼻, パワフルトレードセンター and JZNK501 exist only as 360–568px photographs.

## Contact form
Validated in the browser and on the server, with a honeypot and a limit of 5 messages per 10 minutes. To send mail,
set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM`. Until then it tells visitors nothing was sent.
