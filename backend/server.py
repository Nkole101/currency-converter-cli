import os
import sys

# Allow importing the existing CLI modules (converter.py, utils.py, logger.py)
# which live at the repo root, one level up from this file.
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from converter import CurrencyConverter
from utils import validate_currency, validate_amount
from logger import app_logger

app = FastAPI(title="Currency Converter API")

allowed_origins = os.environ.get("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET"],
    allow_headers=["*"],
)

converter = CurrencyConverter()


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/currencies")
def list_currencies():
    try:
        return {"currencies": converter.list_currencies()}
    except (ConnectionError, RuntimeError) as e:
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        app_logger.critical(f"Unexpected error listing currencies: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="An unexpected error occurred.")


@app.get("/api/convert")
def convert(from_currency: str, to_currency: str, amount: str):
    try:
        source = validate_currency(from_currency)
        target = validate_currency(to_currency)
        value = validate_amount(amount)
        result = converter.convert(source, target, value)
        return {
            "from": source,
            "to": target,
            "amount": value,
            "result": result,
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except (ConnectionError, RuntimeError) as e:
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        app_logger.critical(f"Unexpected error converting currency: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="An unexpected error occurred.")
