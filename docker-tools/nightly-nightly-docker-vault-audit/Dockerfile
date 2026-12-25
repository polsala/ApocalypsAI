FROM python:3.11-slim

WORKDIR /app

COPY src/ /app/src/
COPY tests/ /app/tests/

RUN pip install --no-cache-dir pyyaml

VOLUME ["/vault"]

ENTRYPOINT ["python", "src/audit.py"]
