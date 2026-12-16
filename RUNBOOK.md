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
2. HARVEST new pieces at scale (the main job; aim for hundreds of new pieces per run until the listing is exhausted).
   Method: open each shop's own sale listing filtered to one size (XXS, then XS, then S) and sorted by biggest discount, and read the whole listing page. Every item on a size-filtered listing is in stock in that size, and the listing shows the shop's own sale and original prices, so it counts as the shop's own page: take qualifying items straight from it (material and wash "See product page"). Go to the next page and keep going while the page still contains items at 70% or more off; stop when a whole page has none. Use browser_snapshot with `find`/`filter`/offset to read long pages in parts rather than skipping them.
   Sources, in priority order (find the size filter and discount sort on each site yourself):
   - Zalando: zalando.co.uk (e.g. https://www.zalando.co.uk/womens-clothing-sale/__size-XS/?order=sale, next pages with &p=2, &p=3 ...), plus the Swiss and German Zalando sites in CHF and EUR.
   - ASOS sale and ASOS Petite sale; PrettyLittleThing petite sale; Next and Very petite sale; Boohoo petite if it loads.
   - Booztlet (filter Discount 70%+), YOOX sale, About You outlet, Zalando Lounge only if no sign-in is needed.
   - Designer: Farfetch sale (final price after any automatic promotion; a promo code that must be typed counts only if the site shows it), The Outnet, Net-a-Porter and Mytheresa sales, SSENSE, Lane Crawford, FWRD, Revolve.
   - US: Nordstrom Rack, Saks Off 5th, Bloomingdale's, Macy's petites, Dillard's petites, Neiman Marcus, J.Crew Factory, Kasper, Alex Evenings.
   - From 26 Dec 2026: Liberty, Harrods, Selfridges, Harvey Nichols winter sales.
   - Chinese designers (quality first): Shushu/Tong, Yuhan Wang, Susan Fang, Rui, Huishan Zhang, Uma Wang, Ms Min, Icicle, Shang Xia, Didu, Comme Moi and similar, on the stores above and the brands' own sites. Only list pieces confirmed on the shop's own page (search-engine snippets are not enough).
   Record for each piece: name, brand, category (Outerwear/Dresses/Trousers/Tops/Knitwear/Jumpsuits/Skirts), sizes (the size filters it appeared under), sale, orig, cur, style (Casual/Smart Casual/Workwear/Formal/Occasionwear/Black Tie), wash and material ("See product page" unless read), url (the product page link from the listing), cut ("regular" unless the item is petite), checked (Swiss time).
   No per-brand cap. Avoid near-duplicates: at most 2 colourways of the same style. If the same piece appears under several size filters, merge the sizes into one entry.
   New shops: add the shop's hostname to `hostInfo` in `src/app.js` so cards say "Shop at <shop>", record its delivery countries in `DELIV` (see step 2b), and add the shop to `src/more_brands.js` if missing.
   Quality: tag nothing extra; the site shows each brand's tier from the directory. Add newly seen brands to `src/more_brands.js` with a sensible tier (lux, pre or high).
   Volume guide: the site pages 60 pieces at a time, so thousands of pieces are fine. Commit and push after each shop (build first), so a long run never loses work.
2b. DELIVERY CHECK. Every shop that has pieces on the site, and every brand added to the directory, needs a delivery record in `DELIV` in `src/app.js` for the nine site countries (CH, DE, AT, FR, IT, FI, UK, US, CN): `y` = delivers, `n` = does not, `only:1` = delivers solely to the `y` countries, plus `src` = the page you read. Read it from the shop's OWN delivery/shipping page, its shipping policy (Shopify shops: /policies/shipping-policy), or its own ship-to country selector. Never use parcel-forwarder or comparison sites as evidence. Mark a country `y` only when the shop names it, names its zone (e.g. "EU", "Europe") or says "worldwide"; mark `n` when the shop says it delivers only elsewhere or its country list omits it; otherwise leave it out (shows as "not confirmed"). Each run, check any shop that has no record or still has unconfirmed countries, starting with those that have the most pieces. Still unconfirmed on 16 Dec 2026: Reiss and Good American (all but home country), Oh Polly (China), YOOX (DE, AT, FR, IT, FI, UK), BIMANI (DE, AT, FR, IT, FI, US), The IQ Collection (UK), Byan, Sophie and Lucie, DIVLOS (all).
2c. WATCH LIST (Spanish labels added 16 Dec 2026): Byan, The IQ Collection, PARIS/64 (incl. its "Last Chance" pages), DIVLOS, MARÀVIC, Sophie and Lucie, Coosy, BIMANI. From 7 January 2027 check each shop's sale / outlet / "rebajas" pages every run and add any piece in XXS–S that meets the rule. Before then, a quick check that they still have no sale is enough. Bags and other unsized items are out of scope.
3. Never invent prices, sizes, stock counts, materials or terms. Never bypass CAPTCHAs, bot checks, sign-ins or paywalls; never use proxies or mirrors; skip a shop that blocks normal browsing and note it.
4. Do not copy shop photos into the site.
5. `python3 build.py` (must print "built"), then commit and push to `main`.
6. Republish the artifact: get its current version, then publish `dist/artifact.html` as `index.html` with that base version.
7. Report: pieces removed, updated, added (by shop), shops that blocked access, and the new total.
