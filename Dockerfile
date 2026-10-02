FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt ./requirements.txt
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r requirements.txt -r backend/requirements.txt

COPY converter.py api.py utils.py logger.py ./
COPY backend/server.py ./backend/server.py

ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "uvicorn backend.server:app --host 0.0.0.0 --port ${PORT}"]
