# Nightly Docker Fortune Cookie

A whimsical containerized utility that dispenses post-apocalyptic developer fortunes and survival aphorisms over a lightweight HTTP server.

## Building and Running

```bash
docker build -t nightly-docker-fortune .
docker run -p 8080:8080 nightly-docker-fortune
```

## Testing

Run the built-in offline test suite:

```bash
python3 tests/test_fortune.py
```
