# nightly‑scavenger‑knapsack

**What it does**

A tiny Rust command‑line tool that helps you pick the most valuable items to carry when you’re roaming the wasteland.  It solves the classic 0/1 knapsack problem: given a list of items (name, weight, value) and a maximum carry weight, it returns the optimal subset of items that maximizes total value.

**Why it’s whimsical**

- Items are described as “scrap metal”, “canned beans”, “radiation‑proof goggles”, etc.
- The output is a JSON array of the chosen item names, perfect for feeding into other post‑apocalypse scripts.

**Installation**

```bash
# Clone the repository (or copy the utility folder into your project)
git clone https://github.com/polsala/ApocalypsAI.git
cd rust-utils/nightly-scavenger-knapsack

# Build the binary (requires Rust toolchain)
cargo build --release
```

**Usage**

```bash
# Prepare an input JSON file (see example below)
cat > inventory.json <<EOF
[
  {"name": "canned beans", "weight": 2, "value": 3},
  {"name": "rusty pipe", "weight": 5, "value": 2},
  {"name": "radiation‑proof goggles", "weight": 1, "value": 5},
  {"name": "scrap metal", "weight": 3, "value": 4}
]
EOF

# Run the tool with a weight limit of 5
cargo run --release -- inventory.json 5
```

**Expected output**

```json
["radiation‑proof goggles","canned beans"]
```

**Testing**

Run the bundled tests with:

```bash
cargo test
```

The tests cover a few deterministic scenarios to ensure the algorithm works correctly.
