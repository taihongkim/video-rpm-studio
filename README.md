# Video RPM Studio

[Try the live dashboard](https://taihongkim.github.io/video-rpm-studio/) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

A local-first, responsive dashboard for comparing TikTok and Facebook video performance. Track how much your content earns, how audiences watch it, and which videos are most efficient at generating revenue.

![Dashboard preview using fictional example data](docs/dashboard-preview.png)

## Features

- Add, edit and delete video records for either platform.
- Calculate **qualified RPM** and **effective RPM** from your own analytics.
- Compare platform revenue efficiency and rank your top videos.
- Match identical video titles across TikTok and Facebook to see which earns a higher qualified RPM, using the same reporting period.
- Track average watch-time retention and completion alongside earnings.
- Filter by platform or title and sort by key metrics.
- Download a blank CSV template, then import and export CSV backups. Load clearly marked fictional examples to explore the interface.
- All records stay in your browser's local storage. No account, API key, tracking, or external libraries required.

## Run locally

Open `index.html` in a modern browser, or run a local server from the repository folder:

```sh
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000). Use `Add video` to enter actual figures from the same reporting window in TikTok or Facebook's creator dashboard. Earnings are denominated in USD. Browser storage is specific to each origin and device; export a CSV to back up or move data.

## Metric definitions

| Metric | Calculation |
| --- | --- |
| Qualified RPM | Earnings / qualified views × 1,000 |
| Effective RPM | Earnings / total views × 1,000 |
| Retention | Average watch time / video duration × 100 |
| Completion | Percentage watched to the end, entered from platform analytics |

Aggregate RPM uses summed earnings and views, not the simple mean of per-video rates. Rows with missing qualified views are excluded from qualified RPM and qualified share; all rows count toward effective RPM. Zero denominators display as unavailable. Retention may exceed 100% because of repeat viewing. Calculations are descriptive, not payout forecasts. Definitions and eligibility can differ between platforms. See official [TikTok Creator Rewards guidance](https://support.tiktok.com/en/business-and-creator/creator-rewards-program/how-is-the-creator-rewards-program-different-from-the-tiktok-creator-fund) and [Meta Content Monetization metrics](https://about.fb.com/news/2026/03/creator-fast-track-grow-your-audience-earn-money-on-facebook/).

## CSV format

`title,platform,date,duration,views,qualified,earnings,watch,completion`

`date` is YYYY-MM-DD, duration and watch time use seconds, completion is 0–100, and earnings are USD. Qualified views, watch time and completion may be blank. Import adds records; it does not merge duplicates. To transfer records unchanged, import into a fresh dashboard. Spreadsheet formula-like titles are escaped on export for safety.

## Test

With Node.js installed:

```sh
npm test
```

## Host with GitHub Pages (optional)

This project's static files can be served directly from the root of the repository. In a repository where Pages is available, choose **Settings → Pages → Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub Pages may be public even if its source repository is private; review site visibility before enabling it. No deployment is needed to run locally.

Do not commit private creator analytics or exported CSV files. Sample records in the app are fictional. No automatic platform integrations are included.

## License

[MIT License](LICENSE). Contributions are welcome.
