# nightly-wasteland-inv-gen

Generates a random post‑apocalyptic scavenger inventory list.

## Installation

```sh
cargo install --path .
```

## Usage

```sh
nightly-wasteland-inv-gen [COUNT]
```

- `COUNT` (optional) – number of items to generate (default: 10).

The program prints a bullet‑point list of items, e.g.:

```
- Canned Beans
- Bottled Water
- Handgun
```

## How it works

The utility selects items from a weighted list that reflects their rarity in a wasteland setting. Common supplies like *Canned Beans* have higher weight, while rare finds like *Rare Artifact* are much less likely to appear.
