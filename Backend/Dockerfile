# Backend Dockerfile
FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

# Install dependencies
COPY requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy source
COPY . .

EXPOSE 8000

# Default environment (override in compose or env)
# ENV DB_NAME=/data/shortener.db
# ENV BACKEND_URL=http://localhost:8000

CMD ["sh", "-c", "python trigger.py && uvicorn app:app --host 0.0.0.0 --port 8000"]
