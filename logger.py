import logging
import os

# Configure basic logging
logging.basicConfig(
    filename="app.log",
    level=logging.INFO, # Log INFO level and above to file
    format="%(asctime)s - %(levelname)s - %(name)s - %(message)s"
)

# Optional: Add a console handler for DEBUG level messages during development
# console_handler = logging.StreamHandler()
# console_handler.setLevel(logging.DEBUG) # Log DEBUG level and above to console
# formatter = logging.Formatter("%(asctime)s - %(levelname)s - %(name)s - %(message)s")
# console_handler.setFormatter(formatter)
# logging.getLogger().addHandler(console_handler)

# Create a logger instance for easier import and use across modules
app_logger = logging.getLogger("currency_converter_cli")