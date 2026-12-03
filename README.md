# Smart University Map (`smart-campus-ai`)

Interactive campus map and **UoS Guide** AI assistant for the **University of Sulaymaniyah (زانکۆی سلێمانی)** — mobile-first and laptop-ready with full **Kurdish (Sorani, RTL)** support and an optional **English (LTR)** toggle.

## Project Structure

```text
smart-campus-AI/
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── src/
│   ├── server.js              # Express server + Leaflet static mount + /api/health, /api/locations, /api/assistant
│   └── gemini-service.js      # @google/genai grounded UoS Guide service
└── public/
    ├── index.html             # Smart University Map UI (RTL Kurdish default + EN toggle)
    ├── styles.css             # Responsive mobile & desktop styles
    ├── app.js                 # Leaflet OpenStreetMap integration, filters, UoS Guide chat, & modals
    ├── qr.js                  # Offline-ready pure JS SVG QR code generator
    └── data/
        └── uos-dataset.js     # Real-world University of Sulaymaniyah coordinates & campus dataset
```

## Setup & Running Locally

1. **Install Node.js** (v20 or newer).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment variables**:
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-4-hydrogen
   PORT=3000
   ```
4. **Start the server**:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in your browser.

## Key Features

- **Interactive Real-World Campus Map (Leaflet + OpenStreetMap)**: Centered on University of Sulaymaniyah campuses (New Campus in Qularaisi/Qlyasan, Old Campus in City Center, and Bakrajo Campus) with street/satellite layer toggle, search, campus filter, category filter, and detailed location info cards.
- **UoS Guide (Gemini AI Assistant)**: Backend `/api/assistant` route powered by `@google/genai` (`gemini-4-hydrogen`), grounded in `public/data/uos-dataset.js`, replying in clear Kurdish (or English) and returning a matching `locationId` so the Leaflet map automatically flies to and highlights the referenced place.
- **Mobile & Desktop Ready**: Responsive layout with quick-ask buttons, browsable campus directory, deep links (`?loc=<locationId>`), and a **Share & QR Code** modal.
