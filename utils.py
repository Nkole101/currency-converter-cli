from logger import app_logger

def validate_currency(code):
    app_logger.debug(f"Validating currency code: {code}")
    if not code.isalpha() or len(code) != 3:
        app_logger.warning(f"Invalid currency code format: '{code}'. Must be 3 letters.")
        raise ValueError("Currency must be a 3-letter code (e.g. USD).")

    validated_code = code.upper()
    app_logger.debug(f"Currency code '{code}' validated as '{validated_code}'.")
    return validated_code


def validate_amount(amount):
    app_logger.debug(f"Validating amount: {amount}")
    try:
        value = float(amount)
    except ValueError:
        app_logger.warning(f"Invalid amount format: '{amount}'. Not a number.")
        raise ValueError("Amount must be a number.")

    if value <= 0:
        app_logger.warning(f"Invalid amount value: {value}. Must be greater than zero.")
        raise ValueError("Amount must be greater than zero.")

    app_logger.debug(f"Amount '{amount}' validated as {value}.")
    return value
