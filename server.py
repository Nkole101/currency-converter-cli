from fastapi import FastAPI
from converter import CurrencyConverter
from utils import validate_currency, validate_amount

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "Currency Converter API is running"}


@app.get("/convert")
def convert(from_currency: str, to_currency: str, amount: float):
    from_currency = validate_currency(from_currency)
    to_currency = validate_currency(to_currency)
    amount = validate_amount(amount)

    converter = CurrencyConverter()
    result = converter.convert(from_currency, to_currency, amount)

    return {
        "from": from_currency,
        "to": to_currency,
        "amount": amount,
        "result": result,
    }
