from api import ExchangeRateAPI
from logger import app_logger

class CurrencyConverter:
    def __init__(self):
        self.api = ExchangeRateAPI()
        app_logger.debug("CurrencyConverter initialized.")

    def convert(self, from_currency, to_currency, amount):
        app_logger.info(f"Converting {amount} {from_currency} to {to_currency}.")
        if from_currency == to_currency:
            app_logger.info(f"Source and target currencies are the same: {from_currency}. Returning original amount.")
            return amount

        rates = self.api.get_rates(from_currency)
        app_logger.debug(f"Fetched rates for {from_currency}.")

        rate = rates.get(to_currency)

        if rate is None:
            app_logger.warning(f"Unsupported target currency: {to_currency} when converting from {from_currency}.")
            raise ValueError(f"'{to_currency}' is not a supported currency for conversion from '{from_currency}'. Try --list to see all supported currencies.")

        result = amount * rate
        app_logger.info(f"Calculated conversion: {amount} {from_currency} * {rate} = {result} {to_currency}.")
        return result

    def list_currencies(self):
        app_logger.info("Fetching list of supported currencies.")
        try:
            currencies = self.api.get_supported_currencies()
            app_logger.info(f"Successfully fetched {len(currencies)} supported currencies.")
            return currencies
        except Exception as e:
            app_logger.error(f"Error fetching supported currencies: {e}", exc_info=True)
            raise