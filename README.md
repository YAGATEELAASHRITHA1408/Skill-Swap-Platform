# Mutual — Skill Swap Platform

Teach one thing, learn another. **Mutual** pairs people whose skills fit together:
you list what you can teach and what you want to learn, and the app finds mutual
matches so you can arrange a swap. No money changes hands.

Built with **React + Vite** and **plain CSS**. Icons by `lucide-react`.

## What it does

- **Your skills** — edit your profile: things you teach (with a skill level) and
  things you want to learn. Everything re-matches live as you change it.
- **Matching** — when someone wants what you offer *and* offers what you want,
  that's a **perfect swap**. One-directional overlap is a **partial** match.
- **Browse** — member grid sorted so your matches float to the top, with search,
  category filters, and a "my matches only" toggle. Overlapping skills are
  highlighted on each card.
- **Request a swap** — pick exactly which skill you'll teach and which you'll
  learn (overlaps are pre-selected), then track requests in the Requests section.

## Run it

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install      # install dependencies
npm run dev      # start the dev server (prints a localhost URL)
```

Then open the URL it prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Project structure

```
skill-swap/
├── index.html              # HTML entry point (loads fonts + the app)
├── package.json            # dependencies and scripts
├── vite.config.js          # build config
└── src/
    ├── main.jsx            # React entry — mounts <App/>
    ├── App.jsx             # top-level app, state, and layout
    ├── index.css           # all styles
    ├── data.js             # skill catalog + seed members + default profile
    ├── utils.js            # matching logic and small helpers
    └── components/
        ├── Overlay.jsx     # modal shell + Escape-to-close hook
        ├── Pieces.jsx      # Stat + Step presentational bits
        ├── FeaturedSwap.jsx# hero "swap card" (the signature element)
        ├── MemberCard.jsx  # a person in the exchange
        ├── SwapModal.jsx   # compose and send a swap request
        └── ProfileModal.jsx# edit your own teach/learn skills
```

## Notes

- Data lives in React state and resets on refresh — there's no backend. To
  persist profiles and requests you'd wire `data.js` up to an API or local
  storage.
- Fonts (Bricolage Grotesque, Inter, Space Mono) load from Google Fonts via the
  `<link>` tags in `index.html`.
