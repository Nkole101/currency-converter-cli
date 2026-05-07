import argparse
from converter import CurrencyConverter
from utils import validate_currency, validate_amount
from logger import app_logger

def main():
    app_logger.info("Application started.")

    parser = argparse.ArgumentParser(
        description="Convert currencies using real-time exchange rates",
        formatter_class=argparse.RawTextHelpFormatter
    )

    # Make conversion arguments optional to allow --list to work alone
    parser.add_argument("from_currency", nargs='?', help="Base currency (e.g. USD)")
    parser.add_argument("to_currency", nargs='?', help="Target currency (e.g. ZMW)")
    parser.add_argument("amount", nargs='?', help="Amount to convert")
    parser.add_argument("--list", action="store_true", help="List all supported currency codes.")

    args = parser.parse_args()

    if args.list:
        try:
            converter = CurrencyConverter()
            currencies = converter.list_currencies()
            print("\nSupported Currencies:")
            # Print currencies in a clean grid
            cols = 5
            for i in range(0, len(currencies), cols):
                print(" ".join(f"{c:<5}" for c in currencies[i:i+cols]))
            app_logger.info("Successfully listed supported currencies.")
            return
        except Exception as e:
            app_logger.error(f"Error fetching list: {e}", exc_info=True)
            print(f"Error: Could not retrieve currency list.")
            return

    if not all([args.from_currency, args.to_currency, args.amount]):
        parser.error("The following arguments are required: from_currency, to_currency, amount (unless --list is used).")

    try:
        app_logger.info(f"Initiating conversion: {args.amount} {args.from_currency} to {args.to_currency}")
        from_currency = validate_currency(args.from_currency)
        to_currency = validate_currency(args.to_currency)
        amount = validate_amount(args.amount)

        converter = CurrencyConverter()
        result = converter.convert(from_currency, to_currency, amount)

        print(f"\n{amount:.2f} {from_currency} = {result:.2f} {to_currency}")
        app_logger.info(f"Conversion successful: {result:.2f} {to_currency}")
    except ValueError as e:
        app_logger.warning(f"Validation error: {e}")
        print(f"Error: {e}")
    except (ConnectionError, RuntimeError) as e:
        app_logger.error(f"Operational error: {e}")
        print(f"Error: {e}")
    except Exception as e:
        app_logger.critical(f"Unexpected error: {e}", exc_info=True)
        print("An unexpected error occurred. Please check app.log.")

if __name__ == "__main__":
    main()