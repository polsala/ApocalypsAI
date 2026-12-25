# nightly-uptime-emoji-report

**Summary**: Displays the system's uptime and attaches a whimsical emoji that reflects the system's "mood" based on how long it's been running.

## Usage

```bash
./src/uptime_report.sh          # real uptime
./src/uptime_report.sh 3600     # for testing: pretend 1 hour uptime
```

The script prints something like:

```
System uptime: 2 days, 3 hours, 15 minutes - Mood: 🌤️
```

## Emoji mapping

- < 1 day → 🌞 (fresh and energetic)
- 1‑3 days → 🌤️ (still bright)
- 3‑7 days → 🌥️ (a bit cloudy)
- 7‑30 days → 🌧️ (rainy)
- > 30 days → 🌪️ (stormy)

## Testing

Run the bundled tests with:

```bash
bash tests/test_uptime_report.sh
```
