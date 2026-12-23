# CCT - Customer Care Tool (Ayudín)

## Overview
A React + TypeScript web application for travel agents and airline customer service representatives. It provides two main tools:
1. **Itinerary Parser** – Converts raw GDS flight itinerary text into human-readable format in Spanish, English, and Portuguese.
2. **Fee Calculator** – Calculates ancillary costs (baggage, fees) in USD and ARS with manual exchange rate input.

## Tech Stack
- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 6
- **Styling:** Plain CSS (per-component)
- **Icons:** FontAwesome
- **State:** React Hooks + Context API (custom ModalProvider)

## Project Structure
```
/
├── src/
│   ├── components/
│   │   ├── Calc/         # Fee calculator component
│   │   ├── ItinToText/   # Itinerary parser component
│   │   ├── Footer/
│   │   └── OpenTicket/
│   ├── modal/            # Custom modal system via Context API
│   ├── utils/
│   │   ├── parse-itin.ts # Regex-based GDS itinerary parser
│   │   └── airports.ts   # Airport code dictionary
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── vite.config.ts
└── package.json
```

## Development
- **Dev server:** `npm run dev` (Vite uses its local development defaults)
- **Build:** `npm run build` (TypeScript check + Vite build + creates Windows .bat launcher)
- **Output:** Single bundled HTML file in `dist/` (uses vite-plugin-singlefile)

## Deployment
- **Type:** Static site
- **Build command:** `npm run build`
- **Public directory:** `dist`

## Notes
- Originally designed as a portable offline tool (single HTML file + Windows .bat launcher)
- No backend — purely client-side application
- Tailored for the Argentinian travel agent market (ARS/USD currency handling)
