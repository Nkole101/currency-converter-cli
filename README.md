# Currency Converter

**A Python CLI, web API, and installable PWA for instant currency conversion.**

This project demonstrates professional software engineering practices, including **Object-Oriented Programming (OOP)**, **structured logging**, **robust error handling**, and **clean API integration**. It provides real-time data for over 150 currencies via the [open.er-api.com](https://www.exchangerate-api.com/) exchange rate API with zero configuration required.

[![Python Version](https://img.shields.io/badge/python-3.8%2B-blue)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- Convert between 150+ currencies
- **Search by code, currency name, or country** (e.g. typing "japan" finds JPY - Japanese Yen)
- **List supported currencies** using the `--list` flag
- No API key required
- Clean OOP architecture with shared core logic across CLI and web
- Input validation and robust error handling
- **Professional logging**: all operations and errors tracked in `app.log`
- **Web UI**: React frontend, installable as a PWA on iOS, Windows, and any browser
- **Web API**: FastAPI service that both the frontend and other clients can call

## Architecture

The CLI and the web app share the same core conversion logic (`converter.py`, `api.py`, `utils.py`, `logger.py`). The FastAPI backend is a thin wrapper around that core, and the React PWA is a thin client of the backend.

```mermaid
flowchart TD
    subgraph Clients
        CLI["CLI<br/>main.py"]
        PWA["React PWA<br/>installable on iOS / Windows / Web"]
    end

    subgraph Core["Shared core logic"]
        Converter["converter.py<br/>CurrencyConverter"]
        Validate["utils.py<br/>validation"]
        Logger["logger.py<br/>app.log"]
    end

    subgraph Backend["backend/ - FastAPI, deployed on Render"]
        Server["server.py<br/>REST endpoints"]
    end

    ExAPI["api.py<br/>ExchangeRateAPI"]
    External[("open.er-api.com")]

    CLI --> Converter
    PWA -- "HTTPS / JSON" --> Server
    Server --> Converter
    Converter --> ExAPI
    Converter --> Validate
    Converter --> Logger
    ExAPI --> External
```

### Request flow (web UI)

```mermaid
sequenceDiagram
    actor User
    participant PWA as React PWA (Vercel)
    participant API as FastAPI (Render)
    participant Conv as CurrencyConverter
    participant Ext as open.er-api.com

    User->>PWA: Enter amount, pick From/To currency
    PWA->>API: GET /api/convert?from_currency=USD&to_currency=ZMW&amount=10
    API->>Conv: convert(from, to, amount)
    Conv->>Ext: GET /v6/latest/USD
    Ext-->>Conv: exchange rates JSON
    Conv-->>API: converted amount
    API-->>PWA: 200 OK { from, to, amount, result }
    PWA-->>User: "10.00 USD = 181.40 ZMW"
```

### Deployment topology

```mermaid
flowchart LR
    Dev["Developer"] -- "git push" --> GitHub[("GitHub repo")]

    GitHub -- "auto-deploy" --> Render["Render<br/>backend/ FastAPI service"]
    GitHub -- "auto-deploy" --> Vercel["Vercel<br/>frontend/ static PWA"]

    Vercel -- "VITE_API_URL" --> Render

    subgraph Users
        iOS["iOS Safari"]
        Win["Windows Chrome / Edge"]
        Web["Any browser"]
    end

    iOS -- HTTPS --> Vercel
    Win -- HTTPS --> Vercel
    Web -- HTTPS --> Vercel
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for a deeper dive, including the PWA install/offline flow and module responsibilities.

## Project Structure

```text
currency-converter-cli/
├── main.py                  # CLI entrypoint (argparse)
├── converter.py              # CurrencyConverter - core conversion logic
├── api.py                    # ExchangeRateAPI - exchange rate HTTP client
├── utils.py                   # Input validation helpers
├── logger.py                  # Logging configuration (writes app.log)
├── requirements.txt            # CLI dependencies
├── render.yaml                 # Render deploy config for backend/
│
├── backend/                    # FastAPI web API (deployed on Render)
│   ├── server.py                 # REST endpoints, wraps converter.py
│   └── requirements.txt
│
└── frontend/                   # React + Vite PWA (deployed on Vercel)
    ├── vite.config.js             # vite-plugin-pwa (manifest, service worker)
    ├── vercel.json                 # SPA rewrite config
    ├── public/                     # PWA icons (192/512/maskable/apple-touch)
    └── src/
        ├── App.jsx                   # Converter form + result
        ├── CurrencySelect.jsx          # Searchable currency combobox
        ├── currencyData.js              # ISO 4217 code -> name/country dataset
        └── api.js                        # Fetch wrapper for the backend
```

## CLI Usage

```bash
git clone https://github.com/Nkole101/currency-converter-cli.git
cd currency-converter-cli
pip install -r requirements.txt
python main.py USD ZMW 10
```

```text
10.00 USD = 188.54 ZMW
```

List all supported currency codes:

```bash
python main.py --list
```

## Running the web app locally

**Backend (FastAPI):**

```bash
pip install -r backend/requirements.txt
uvicorn backend.server:app --reload --port 8000
```

**Frontend (React + Vite PWA):**

```bash
cd frontend
npm install
npm run dev
```

By default the frontend talks to `http://127.0.0.1:8000`. Override this by creating `frontend/.env.local` with `VITE_API_URL=http://127.0.0.1:8000`.

## Deployment

### Backend → Render

1. Push this repo to GitHub.
2. In Render, create a new **Web Service** from the repo (it will pick up `render.yaml` automatically).
3. Once deployed, note the service URL, e.g. `https://currency-converter-api.onrender.com`.
4. (Optional but recommended) set the `ALLOWED_ORIGINS` env var on the Render service to your Vercel frontend URL instead of `*`, to restrict CORS.

### Frontend → Vercel

1. In Vercel, import the repo and set the project **Root Directory** to `frontend`.
2. Set the environment variable `VITE_API_URL` to your Render backend URL from above.
3. Deploy. Vercel auto-detects the Vite build (`npm run build`, output `dist`).

### PWA install

Once the frontend is deployed over HTTPS (Vercel gives you this by default):
- **Windows/Chrome/Edge**: visit the site, click the install icon in the address bar.
- **iOS Safari**: open the site, tap Share → "Add to Home Screen".
- **Android**: Chrome will prompt to install, or use the browser menu → "Install app".

## Technologies

- Python, FastAPI, Requests
- React, Vite, vite-plugin-pwa
- REST API

## Future Improvements

- Add caching
- Add historical exchange rate data

## License

MIT License
