FROM python:3.11-slim

WORKDIR /app

COPY src/ /app/src/
COPY tests/ /app/tests/

EXPOSE 8080

CMD ["python", "src/shield_service.py"]
