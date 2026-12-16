# Petite 7-11 – daily re-check procedure

This file is the standing brief for the daily scheduled re-check. It is written for whoever runs it, human or Claude.

## The rules a piece must meet
- Women's clothing in XXS, XS or S. Petite cuts and regular cuts both count; regular-cut pieces carry `cut:"regular"`.
- **At least 70% off** the shop's own original price. A shop's own "70% off" label is accepted when rounding to the cent is the only gap.
- **Sale price under 110** in the shop's own currency (GBP, EUR, CHF or USD).
- The size must be shown in stock on the shop's own page or size-filtered sale list at the time of checking.

## Hard limits
- Read shop pages like a normal visitor. Never get past CAPTCHAs, bot checks or "are you human" pages. Never use proxies, mirrors or caches to get round a block. If a shop blocks, note it and move on.
- Never copy retailers' product photos. The garment illustrations are drawn by `src/art.js` from each piece's name.
- Never invent prices, sizes, stock counts, materials, care or delivery terms. Unknown fields stay "See product page", "See label" or "Not confirmed".
- Only add `left:N` ("only N left") when the shop's own page states that number.

## Files
- `src/deals_block.js` holds the pieces (`deals` array) and `LAST_SCAN`. This is normally the only file a re-check edits.
- `src/brands.js` and `src/more_brands.js` hold the brand directory and checked delivery/returns terms.
- `python3 build.py` builds `index.html` (public site, not indexed) and `build/artifact.html` (the Claude version). It fails if the script has a syntax error.

## Each piece's fields
`name, brand, category, sizes, sale, orig, cur, style, wash, material, url`, optional `cut:"regular"`, optional `checked:"YYYY-MM-DDTHH:MM:00+01:00"` (Europe/Zurich time of the check), optional `left:N`.

## Daily procedure
1. Re-check every listed piece on its own shop link (or the shop's size-filtered sale list).
   - Still on sale in XXS–S and still meeting the rules: update `sale`, `orig`, `sizes` and set `checked` to now.
   - Sold out in XXS–S, price back up, or no longer meeting the rules: remove it.
   - Page blocked or unreachable today: keep it, leave its `checked` unchanged (the page then shows its age).
2. Look for new qualifying pieces in the sale sections that worked before: Zalando UK (womens-clothing-sale filtered to XXS, XS, S, sorted by discount), Booztlet, YOOX (size filter), PrettyLittleThing petite sale, Kasper, Alex Evenings, J.Crew Factory petite, Phase Eight petite, Oh Polly, Good American. From 26 December also try the UK department stores' winter sales: Liberty, Harrods, Selfridges, Harvey Nichols, and Globus in Switzerland.
3. Set `LAST_SCAN` to the time the scan finished.
4. Run `python3 build.py`, then open `build/artifact.html` in a headless browser and confirm there are no script errors and the piece count is as expected.
5. Commit and push `src/`, `index.html` and `build/` to `main` (GitHub Pages publishes the public site from `main`).
6. Publish `build/artifact.html` as `index.html` to the Claude artifact "Petite 7-11" (slug `5023ca9a-753e-4fd4-bc29-b69873198cc0`), reading its current version first and passing it as the base version.
7. Write a short summary: pieces checked, removed, added, still blocked shops, and the new total.
