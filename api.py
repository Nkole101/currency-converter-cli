import requests
from logger import app_logger

class ExchangeRateAPI:
    def __init__(self):
        self.base_url = "https://open.er-api.com/v6/latest/"
        app_logger.debug(f"ExchangeRateAPI initialized with base URL: {self.base_url}")

    def get_rates(self, base_currency):
        url = self.base_url + base_currency
        app_logger.info(f"Requesting exchange rates for base currency: {base_currency} from URL: {url}")

        try:
            response = requests.get(url)
            response.raise_for_status() # Raise HTTPError for bad responses (4xx or 5xx)
        except requests.exceptions.ConnectionError as e:
            app_logger.error(f"Network connection error during API request to {url}: {e}", exc_info=True)
            raise ConnectionError("Network error. Please check your internet connection.")
        except requests.exceptions.Timeout as e:
            app_logger.error(f"API request to {url} timed out: {e}", exc_info=True)
            raise ConnectionError("API request timed out. Please try again.")
        except requests.exceptions.RequestException as e:
            app_logger.error(f"An unexpected request error occurred for {url}: {e}", exc_info=True)
            raise RuntimeError(f"An unexpected API request error occurred: {e}")

        if response.status_code != 200:
            app_logger.error(f"API request to {url} failed with status code: {response.status_code}. Response: {response.text}")
            raise RuntimeError(f"API request failed with status {response.status_code}. Please try again later.")

        data = response.json()
        app_logger.debug(f"Received API response for {base_currency}: {data}")

        if data.get("result") != "success":
            error_type = data.get('error-type', 'unknown error')
            app_logger.error(f"API returned an error for {base_currency}. Result: {data.get('result')}. Error type: {error_type}")
            raise RuntimeError(f"API returned an error: {error_type}. Please try again later.")

        app_logger.info(f"Successfully fetched rates for {base_currency}.")
        return data["rates"]

    def get_supported_currencies(self):
        # Use a common base currency (e.g., USD) to get all available currency codes
        url = self.base_url + "USD"
        app_logger.info(f"Requesting all supported currencies from URL: {url}")
        try:
            response = requests.get(url)
            response.raise_for_status()
        except requests.exceptions.RequestException as e:
            app_logger.error(f"Network error during API request for supported currencies to {url}: {e}", exc_info=True)
            raise ConnectionError(f"Network error when fetching currency list: {e}. Please check your internet connection.")

        data = response.json()
        if data.get("result") != "success":
            error_type = data.get('error-type', 'unknown error')
            app_logger.error(f"API returned an error when fetching currency list. Result: {data.get('result')}. Error type: {error_type}")
            raise RuntimeError(f"API returned an error when fetching currency list: {error_type}. Please try again later.")

        currencies = sorted(list(data["rates"].keys()))
        app_logger.info(f"Successfully fetched {len(currencies)} supported currencies.")
        return currencies