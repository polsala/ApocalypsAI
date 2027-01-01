FROM python:3.11-alpine
WORKDIR /app
COPY src/ /app/src/
COPY tests/ /app/tests/
ENTRYPOINT ["python", "src/scanner.py"]
