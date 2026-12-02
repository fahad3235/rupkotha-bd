# Rupkotha BD — Classic Bangla Folk Tales

A free, fully offline bilingual library of classic Bangla folk tales (রূপকথা), retold in English and বাংলা: read the tales, take the quiz, meet the characters, and track your progress — with no internet at all.

**Live site:** https://fahad3235.github.io/rupkotha-bd/
**Repo:** https://github.com/fahad3235/rupkotha-bd

## The problem

Bangladeshi parents, teachers and readers who want the classic folk tales — Saat Bhai Champa, Lalkamal Nilkamal, Kiranmala, Tuntuni, Gopal Bhar — mostly find scanned books, English-only apps, or videos. Rupkotha BD is a tiny, honest alternative: eight beloved tales retold in the app's own words in both English and বাংলা, readable on a shared family phone, in a classroom, or on the bus, with no account and no internet.

## Features

- **8 classic tales** — Saat Bhai Champa, Lalkamal Nilkamal, Kiranmala, Tuntuni, Shukhu and Dukhu, Shiyal Pandit, Buddhu and Bhutum, Gopal Bhar. Each retold in the app's own words: 5 short paragraphs in English and 5 in বাংলা, plus tale type, age range, reading time, origin note and moral in both languages.
- **Library** — tale cards with EN+BN titles, type, age and reading time, read badges and favourite stars; search across English and বাংলা titles and morals; type chips (All / Fairy tale / Animal fable / Trickster / Humour); age filter (5–10 / 6–12); favourites-only toggle.
- **Reader** — full reading view with paragraphs, A− / A+ font size (16–26 px, remembered), origin note, moral box, a scroll progress bar, mark-as-read button, and previous / next tale buttons.
- **Quiz** — 10 questions (one per tale + 2 moral questions), questions and options shuffled every round, instant feedback with the correct answer shown, best score saved on the device, and a full answer review at the end.
- **Characters** — an index of 14 characters (Kiranmala, Lalkamal, Nilkamal, Parul, Tuntuni, Shukhu, Dukhu, Shiyal, Buddhu, Bhutum, Gopal Bhar, King Krishnachandra, the Demon Queen, the Wicked Queen), each with a one-line description in both languages and a link to their tale.
- **My Progress** — tales read (x/8), quiz best score, favourites count, a list of finished tales, and a typed-DELETE erase.
- **Data** — JSON export (download) and strict import validation: malformed or wrong-shape backups are rejected with existing data left intact; typed-DELETE erase.
- **Bilingual UI (EN / বাংলা)** — every label in both languages, persisted; Bengali digits when বাংলা is active.
- **Fully offline** — zero network requests; all data and progress live in `localStorage` on the device. Works from `file://` or GitHub Pages.

## Tech stack

- Vanilla HTML + CSS + JavaScript — no framework, no build step, no CDN.
- Pure-ASCII sources: every Bengali string is a `\uXXXX` escape in the JS files (generated at build time by a script that is not shipped). Verified with `grep -rP '[^\x00-\x7F]'`.
- `localStorage` only: `rupkotha-bd-v1` (progress) and `rupkotha-bd-lang` (language).

## Install / run

No install needed. Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Testing

```bash
node tests/unit.test.js   # 27 node tests, no dependencies
node tests/smoke.js       # 96 headless-Chrome checks via raw CDP (headless_shell)
```

See [TEST_RESULTS.md](TEST_RESULTS.md) for the real numbers from the latest run.

## Deployment

Static site — copy the folder to any static host, or enable GitHub Pages on the `main` branch (root).

## Limitations

- **Retellings, not a scholarly edition.** The tales are retold in the app's own words from the well-known folk versions; details vary by telling. No published text was copied. The only publication date claimed is Thakurmar Jhuli (1907), which is well established; the folk-tradition tales carry no date.
- Quiz questions cover the retellings as written in this app, not every variant of the tales.
- Progress, favourites and quiz best scores live only in the browser's `localStorage`; clearing site data erases them (export a JSON backup from the Data tab first).
- Read-aloud is not included; the reader is text-only by design.

## Status

Complete MVP. All 8 tales, quiz, characters, progress and data tools working; 27/27 unit tests and 96/96 headless-Chrome smoke checks green, 0 console/page errors, 0 network requests, 390px mobile verified.
