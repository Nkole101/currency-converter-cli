# Architecture

This document goes deeper than the [README](../README.md) overview: module responsibilities, error handling, and the PWA install/offline flow.

## Module responsibilities

`converter.py`, `api.py`, `utils.py`, and `logger.py` at the repo root are the **shared core** — both `main.py` (CLI) and `backend/server.py` (FastAPI) import them directly and add no conversion logic of their own.

```mermaid
classDiagram
    class CurrencyConverter {
        -ExchangeRateAPI api
        +convert(from, to, amount) float
        +list_currencies() list
    }
    class ExchangeRateAPI {
        -str base_url
        -_fetch_api_data(url) dict
        +get_rates(base_currency) dict
        +get_supported_currencies() list
    }
    class utils {
        <<module>>
        +validate_currency(code) str
        +validate_amount(amount) float
    }
    class main_cli {
        <<CLI entrypoint>>
        +main()
    }
    class server_api {
        <<FastAPI app>>
        +GET /api/convert
        +GET /api/currencies
        +GET /api/health
    }

    main_cli --> CurrencyConverter
    main_cli --> utils
    server_api --> CurrencyConverter
    server_api --> utils
    CurrencyConverter --> ExchangeRateAPI
    CurrencyConverter --> utils
```

## Error handling

Both entrypoints map the same exception hierarchy to their own presentation layer: the CLI prints a message, the API returns an HTTP status.

```mermaid
flowchart TD
    Start["converter.convert() / list_currencies()"] --> Check{Error type?}
    Check -- "ValueError<br/>(bad input)" --> VE
    Check -- "ConnectionError / RuntimeError<br/>(network or upstream API issue)" --> CE
    Check -- "none" --> OK["Return result"]

    VE["CLI: print message<br/>API: HTTP 400"]
    CE["CLI: print message<br/>API: HTTP 502"]

    Check -- "unexpected Exception" --> UE["CLI: log critical, generic message<br/>API: HTTP 500"]
```

## PWA install & offline caching

`vite-plugin-pwa` generates the manifest and service worker at build time. The service worker precaches the app shell and uses a network-first strategy for `/api/*` calls so the UI still loads (with the last-cached rates) if the network is briefly unavailable.

```mermaid
flowchart TD
    Visit["User visits the deployed site over HTTPS"] --> SW["Service worker registers"]
    Visit --> Manifest["manifest.webmanifest served"]

    SW --> Precache["Precache app shell<br/>(JS/CSS/icons)"]
    SW --> Runtime["Runtime cache: /api/*<br/>NetworkFirst, 5s timeout"]

    Manifest --> Install["Browser offers install<br/>(address-bar icon / Add to Home Screen)"]
    Install --> Standalone["Runs in standalone window,<br/>own icon, no browser chrome"]

    Runtime -.->|"network unavailable"| Cached["Serve last cached /api/* response"]
```

## Currency search (frontend only)

`CurrencySelect` filters the live currency-code list returned by `/api/currencies` against the static `currencyData.js` dataset — no backend round-trip per keystroke.

```mermaid
flowchart LR
    Codes["/api/currencies<br/>USD, ZMW, JPY, ..."] --> Select["CurrencySelect"]
    Query["User types a query, e.g. 'japan'"] --> Select
    Static["currencyData.js<br/>code to name/countries map"] --> Select
    Select --> Match["currencyMatchesQuery():<br/>match on code, name, or country"]
    Match --> Filtered["Filtered dropdown list"]
```
