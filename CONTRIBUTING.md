# Contributing

Video RPM Studio welcomes improvements that make creator analytics clearer while keeping real creator data private. It is a small, browser-only project without platform account integrations.

## Getting started

1. Fork the repository and clone your fork.
2. Run `python3 -m http.server 8000`, then open `http://localhost:8000`.
3. Use the fictional example records or make up a new test record. Never commit actual creator analytics.
4. Create a focused branch and make your change. Keep calculation logic in `metrics.js` and UI behavior in `app.js`.
5. Run `npm test` with Node.js 22 or newer and manually test the affected dashboard interaction on desktop and mobile.
6. Open a pull request explaining the user-facing change, test results, and any limitations. Include a screenshot if the UI changed, using fictional data only.

## Design principles

- Keep records in the browser; no external data transmission without an explicitly designed, documented consent flow.
- Clearly distinguish qualified RPM from effective RPM. Missing or zero denominators should not imply a payout rate.
- Preserve compatibility with existing CSV backups and local browser records.
- Use labeled controls, readable text, and responsive layouts.
- Keep dependencies minimal and test calculations with edge cases.

## Issues

Use the bug or feature request template. A clear reproduction with fictional data is more useful than a screenshot containing private metrics. Do not include credentials, platform account details or raw exports.
