# Revision 4: My Page and comparison with ssdgn.info (2026-12-28)

## My Page

- `/login`: new login screen. The form posts to `MYPAGE_LOGIN_URL` (WordPress field names `log`, `pwd`), read at build time.
  While it is empty nothing is sent; the form says so and links to the current login. Tested against a local stand-in only, not the real WordPress.
- `/mypage`: guide with the sample client page from `/payment02` and the topics from `/forums`, labelled 見本.
- The original sample says both "デザインの制作中です" and "検討中になってます"; only the first is kept.

## Added after comparing every public page

| Missing before | Now |
|---|---|
| 283 of 356 interior photos | All 356, on the 12 project pages |
| News photos (up to 3 per entry), previous/next links | All photos of each entry, previous/next links |
| Postal code and address in the contact form | Added, optional, also in the mail |
| HOW TO PAGE menu item | マイページの使い方 (mobile menu, footer) |
| English company statement | `/company` |
| Romanised client names | `/web`, `/tirasi`, `/kanban` |
| Old addresses | Permanent redirects in `next.config.ts` |

## Left out on purpose

- `/voices`: a heading with no testimonials, hidden from the original menu.
- HOW TO USE (`/payment01`): 404 on the original; now redirects to `/mypage`.
- Hokkaido Prion sticker: hidden on the original page.
- Google Analytics: runs on the original. Not added; `/privacy` says no cookies are used, so that text needs a decision first.
