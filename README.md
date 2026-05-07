# Currency Converter CLI

**A high-maturity Python CLI tool for instant currency conversion.**

This project demonstrates professional software engineering practices, including **Object-Oriented Programming (OOP)**, **structured logging**, **robust error handling**, and **clean API integration**. It provides real-time data for over 150 currencies via the Open Exchange Rates API with zero configuration required.

[![Python Version](https://img.shields.io/badge/python-3.8%2B-blue)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- Convert between 150+ currencies
- **List supported currencies** using the `--list` flag
- No API key required
- Clean OOP architecture
- Input validation and error handling
- CLI-based usage
- **Professional Logging**: All operations and errors are tracked in `app.log`

## Installation

```bash
git clone https://github.com/yourusername/currency-converter-cli.git
cd currency-converter-cli
pip install -r requirements.txt
```

## Usage

### Convert Currency

```bash
python main.py USD ZMW 10
```

## Example

```text
10.00 USD = 188.54 ZMW
```

## Project Structure

- `main.py` → CLI interface
- `converter.py` → conversion logic
- `api.py` → API integration
- `utils.py` → validation helpers

## Technologies

- Python
- Requests
- REST API

## Future Improvements

- Add currency list command
- Add caching
- Add GUI (Tkinter or Web)
- Add historical data

## License

MIT License
