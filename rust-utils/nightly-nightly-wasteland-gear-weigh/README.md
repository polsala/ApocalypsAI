# Nightly Wasteland Gear Weight

Utility to calculate the total weight of gear items for post‑apocalyptic scavengers. Provide a JSON file with items and their weights (kg). The tool sums the weights and warns if the total exceeds a configurable limit (default 30 kg).

## Usage

```sh
cargo run -- <path/to/items.json> [max_weight]
```

- `<path/to/items.json>` – JSON file containing an array of objects with `name` (string) and `weight` (number in kilograms).
- `[max_weight]` – Optional maximum safe weight (kg). Defaults to **30**.

### Example `items.json`

```json
[
  {"name": "Backpack", "weight": 2.5},
  {"name": "Water Bottle", "weight": 1.2},
  {"name": "Rifle", "weight": 4.0}
]
```

### Sample Output

```
Total weight: 7.70 kg
```

If the total exceeds the limit:

```
Total weight: 35.20 kg
Warning: exceeds safe carrying capacity of 30.00 kg!
```

## Building

```sh
cargo build --release
```

## Testing

```sh
cargo test
```
