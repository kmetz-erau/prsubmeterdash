# AiM Meter Intelligence Dashboard

## Corrected reading-difference build

This build calculates usage from meter reading differences when the export provides usable previous/current readings. It also prevents malformed MWH fallback rows from being multiplied by 1,000 twice.

A Vercel-ready Next.js dashboard for the AssetWorks AiM meter-readings export.

## What is included

- Interactive filtering by unit, meter, search term, date range, and exceptions.
- Normalized usage totals so electricity is reported in KWH and natural gas in CCF; water remains in GAL.
- Automatic normalization: MWH/GWH are converted to KWH, and CF is converted to CCF. Water readings in GAL remain GAL.
- Monthly usage trend, highest-usage meter ranking, verification KPIs, and recent-reading table.
- Source links back to the AiM meter-reading record when available.
- Asset mapping for electric, gas, and water meters, including property and parent commercial meter.
- Buildings & commercial accounts explorer with searchable property roll-ups and utility-rate details.
- NOAA Climate Data Online historical weather normalization page with HDD/CDD adjustments by building and building-use category.
- The supplied CSV is served from `public/data`, so the dashboard can deploy to Vercel with no database.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to GitHub.
2. In Vercel, choose **New Project** and import the repository.
3. Keep the defaults: Vercel detects Next.js automatically.
4. Deploy.

The dashboard works without environment variables. Historical weather defaults to NOAA's public NCEI daily summary service and Prescott station `USC00026796`.

The weather page uses NOAA NCEI's public Access Data Service through `/api/weather` for the rolling last 30 days. Optional `NOAA_STATION_ID` can override the default Prescott station `USC00026796`.

The provided property/building context is retained at `public/data/property-context.md`. Meters that do not appear in the supplied asset map remain labeled `Unmapped` so they can be reviewed without inventing an association.

## Updating the data

Replace the dated CSV in `public/data` and update `DATA_FILE` in `app/api/meter-data/route.ts` to the new filename before redeploying. The route uses an explicit filename so Vercel includes the CSV in the serverless bundle. You may also set the `METER_DATA_FILE` environment variable to override the filename without changing code.

Keep the same column headers. For a fully automated pipeline, the next step would be moving the CSV to Blob Storage or a database.

The parser also applies a documented B72B rollover correction: B72B readings above 1,000,000 KWH are treated as rollover outliers and replaced with the average of adjacent valid B72B periods. The original source value remains available as `sourceNormalizedUsage`, and the row is marked `Corrected` in the readings table.

## Normalization rules

| Source unit | Dashboard unit | Factor |
| --- | --- | ---: |
| KWH | KWH | 1 |
| MWH | KWH | 1,000 |
| GWH | KWH | 1,000,000 |
| CF | CCF | 0.01 |
| CCF | CCF | 1 |
| GAL | GAL | 1 |
