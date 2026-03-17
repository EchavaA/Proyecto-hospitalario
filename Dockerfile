FROM python:3.11-slim

WORKDIR /app
COPY requirements-enterprise.txt .
RUN pip install --no-cache-dir -r requirements-enterprise.txt

COPY . .
ENV PYTHONPATH=/app
EXPOSE 8000
CMD ["uvicorn", "src.api.main_multisite:app", "--host", "0.0.0.0", "--port", "8000"]
