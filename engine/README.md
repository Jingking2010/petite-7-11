# Petite 7-11 engine (prototype)

Nightly scan-and-match engine for Petite 7-11. Python 3.9+, standard library only.

## What one run does
1. Reads every source in `sources.json`.
2. Maps sizes to XXS / XS / S (US petite, UK, EU, IT, waist and brand-specific systems).
3. Applies the 7-11 rule: at least 70% off and under 110 in the shop's own currency.
4. Stores prices in `petite711.db` (SQLite). It flags new pieces, price drops of 5% or more, restocks and sell-outs since the last run.
5. Writes one alert e-mail per subscriber in `profiles.json` (`out/alerts/`).
6. Writes the brand markdown report (`out/report.html`), `deals.json` for the web page, and `run_log.txt`.

## Run it
    python3 engine.py --date 2026-12-16
    python3 test_engine.py

## Feed types (`sources.json`)
- `site_json`: the site's own format. Today's only source is the 63 hand-checked pieces of 15–16 Dec 2026.
- `google_merchant`: CSV, TSV or XML in Google Merchant layout, which Rakuten, Impact, CJ and many Awin advertisers use. `path` can be a file or the feed URL from your affiliate account.
- `shopify`: a shop's `/products.json` export. Use it only where the shop's terms allow it.

## Going live
1. Get approved by Awin and Rakuten, then add each advertiser's feed URL to `sources.json`.
2. Put the folder on a small server and run it nightly, for example with cron at 05:40 Swiss time.
3. Send the alert pages through an e-mail service such as Postmark or Brevo. That step is not built yet.
4. Optional: set `ANTHROPIC_API_KEY` to have Claude write a three-sentence summary for the report (`ai_summary`).

## Limits of this version
- The profiles in `profiles.json` are made-up samples.
- Conversion rates are fixed mid-December 2026 approximations. Replace them with a daily rate source.
- Sell-out speed and days-to-markdown need about 14 nights of history before they mean anything.
- Brand-specific size tables cover only a few brands. Add more in `BRAND_SIZES`.
- Check each affiliate programme's terms before reselling insight built from its feed in the brand report.
