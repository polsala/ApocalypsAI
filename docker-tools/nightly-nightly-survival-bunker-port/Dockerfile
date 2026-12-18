FROM python:3.11-slim

WORKDIR /app
COPY src/scanner.py /app/scanner.py
COPY tests/test_scanner.py /app/test_scanner.py

ENTRYPOINT ["python", "scanner.py"]
