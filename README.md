# Innerprint — MBTI Personality Test

A production-ready React + TypeScript PWA and Telegram Mini App-compatible personality assessment.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Highlights

- 60 balanced Likert questions across E/I, S/N, T/F, and J/P
- Complete dynamic scoring and confidence calculation
- Detailed reports for all 16 personality patterns
- Lazy-loaded JSON translations for 14 languages; automatic RTL for Persian and Arabic
- Local-only progress, history, favorites, and preferences
- Offline PWA, install icons, responsive light/dark UI
- Compare types, share/copy result, PNG/PDF export, radar and personality wheel
- Optional Telegram WebApp `ready()`/`expand()` integration with no external API dependency

## Add a language

1. Copy `src/locales/en.json` to `src/locales/<code>.json` and translate values without changing keys.
2. Add its metadata to `languages` in `src/i18n.ts`.
3. Add the code to `rtlLanguages` there if it is right-to-left.

All visible interface and content text is resolved through i18next translation files.
