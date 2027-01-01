# Nightly Docker Fortune

A lightweight, containerized fortune cookie service tailored for survivors of the digital wasteland.

## Features
- Serves cynical yet optimistic post-apocalyptic fortunes.
- Fully containerized using Alpine Linux and Python's built-in HTTP server.
- Includes self-contained offline tests.

## Usage
```bash
docker build -t nightly-docker-fortune .
docker run -p 8080:8080 nightly-docker-fortune
```

Test the endpoint:
```bash
curl http://localhost:8080/
```
