# Nightly Survival Quote Server

A whimsical Dockerized HTTP server that serves a random post‑apocalypse survival quote on each request.

## Usage

```sh
docker build -t nightly-survival-quote .
docker run -p 8080:8080 nightly-survival-quote
```

Then visit `http://localhost:8080/quote` to get a JSON response:

```json
{"quote":"When the world ends, make sure your coffee is still hot."}
```

## How it works

The container runs a tiny Flask app that selects a quote from a built‑in list.

## Testing

Run the unit tests with:

```sh
python -m unittest discover -s tests
```
