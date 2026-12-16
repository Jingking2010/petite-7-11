# Petite 7-11 daily re-check (runbook for the scheduled task)

Site: https://jingking2010.github.io/petite-7-11/ (repo root `index.html`, built from `src/`).
Claude artifact copy: slug `5023ca9a-753e-4fd4-bc29-b69873198cc0` (title "Petite 7-11"), owned by Jing; shared with a few invited friends.

## The rule (never relax it)
A piece qualifies only if ALL hold, read from the shop's own page today:
- women's clothing in XXS, XS or S (petite or regular cut), in stock in at least one of those sizes;
- at least 70% off the shop's own original price (sale ÷ original ≤ 0.30, allow cent rounding);
- sale price under 110 in the shop's own currency (GBP, EUR, CHF or USD); for shops that price in RMB or HKD, under the equivalent of CHF 110 (about ¥877).

## Steps
1. Edit `src/deals_block.js` (the `deals` array). For each existing piece, open its `url` in the browser:
   - sold out in XXS–S, removed, or no longer meeting the rule → delete the entry;
   - price changed but still qualifies → update `sale`/`orig`;
   - shop shows an explicit low-stock count ("only 2 left") → set `left:2`; otherwise leave `left` out;
   - set `checked:"YYYY-MM-DDTHH:MM:00+01:00"` (Swiss time of the check).
2. Look for new pieces in size-filtered sale listings sorted by biggest discount, e.g.
   - Zalando UK: https://www.zalando.co.uk/womens-clothing-sale/__size-XS/?order=sale (also `__size-S`, `__size-XXS`)
   - Booztlet: https://www.booztlet.com/eu/en/women/clothing (filter Discount)
   - YOOX, Farfetch sale, and from 26 Dec the UK department-store sales (Liberty, Harrods, Selfridges, Harvey Nichols).
   - US department stores: Nordstrom Rack, Saks Off 5th, Bloomingdale's, Macy's (petites), Dillard's (petites), Neiman Marcus.
   - Chinese designers (quality first): look for Shushu/Tong, Yuhan Wang, Susan Fang, Rui, Huishan Zhang, Uma Wang, Ms Min, Icicle, Shang Xia, Didu, Comme Moi and similar labels on SSENSE, Farfetch, FWRD, Revolve, Lane Crawford, The Outnet and the brands' own sites. Only list pieces confirmed on the shop's own product page (search-engine snippets are not enough). Add new labels to `src/more_brands.js` with tier lux or pre.
   Add qualifying pieces with fields: name, brand, category (Outerwear/Dresses/Trousers/Tops/Knitwear/Jumpsuits/Skirts), sizes, sale, orig, cur, style (Casual/Smart Casual/Workwear/Formal/Occasionwear/Black Tie), wash, material ("See product page" if not read), url (the shop's product page), cut ("regular" unless petite), checked.
   Keep the mix varied and prefer quality: favour luxury and premium labels (tier lux/pre in the directory) over fast fashion when choosing among qualifying pieces. Keep the mix varied: at most about 8 new pieces from any one brand per run.
3. Never invent prices, sizes, stock counts, materials or terms. Never bypass CAPTCHAs, bot checks, sign-ins or paywalls; never use proxies or mirrors; skip a shop that blocks normal browsing and note it.
4. Do not copy shop photos into the site.
   When a shop's own delivery page confirms which countries it delivers to (or that it delivers only to its home country), update `SHIPS` in `src/app.js` for that shop. The site hides pieces from shops marked as not delivering to the visitor's chosen country.
5. `python3 build.py` (must print "built"), then commit and push to `main`.
6. Republish the artifact: get its current version, then publish `dist/artifact.html` as `index.html` with that base version.
7. Report: pieces removed, updated, added (by shop), shops that blocked access, and the new total.
