import requests
from logger import app_logger

class ExchangeRateAPI:
    def __init__(self):
        self.base_url = "https://open.er-api.com/v6/latest/"
        app_logger.debug(f"ExchangeRateAPI initialized with base URL: {self.base_url}")

    def _fetch_api_data(self, url):
        """Internal helper to handle API requests and common error validation."""
        try:
            response = requests.get(url)
            response.raise_for_status()
        except requests.exceptions.ConnectionError as e:
            app_logger.error(f"Network connection error during API request to {url}: {e}", exc_info=True)
            raise ConnectionError("Network error. Please check your internet connection.")
        except requests.exceptions.Timeout as e:
            app_logger.error(f"API request to {url} timed out: {e}", exc_info=True)
            raise ConnectionError("API request timed out. Please try again.")
        except requests.exceptions.RequestException as e:
            app_logger.error(f"An unexpected request error occurred for {url}: {e}", exc_info=True)
            raise RuntimeError(f"An unexpected API request error occurred: {e}")

        data = response.json()
        app_logger.debug(f"Received API response: {data}")

        if data.get("result") != "success":
            error_type = data.get('error-type', 'unknown error')
            app_logger.error(f"API returned an error for {url}. Result: {data.get('result')}. Error type: {error_type}")
            raise RuntimeError(f"API returned an error: {error_type}. Please try again later.")

        rates = data.get("rates")
        if not rates:
            app_logger.error(f"API response missing 'rates' key for URL: {url}")
            raise RuntimeError("Received invalid data format from the exchange rate service.")

        return rates

    def get_rates(self, base_currency):
        url = self.base_url + base_currency
        app_logger.info(f"Requesting exchange rates for base currency: {base_currency}")
        rates = self._fetch_api_data(url)
        app_logger.info(f"Successfully fetched rates for {base_currency}.")
        return rates

    def get_supported_currencies(self):
        url = self.base_url + "USD"
        app_logger.info("Requesting all supported currencies.")
        rates = self._fetch_api_data(url)
        currencies = sorted(list(rates.keys()))
        app_logger.info(f"Successfully fetched {len(currencies)} supported currencies.")
        return currencies