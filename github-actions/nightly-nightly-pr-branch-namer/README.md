# Apocalyptic PR Branch Namer

An automated GitHub Action that inspects your PR title or issue context and generates a vibrant, post-apocalyptic branch name prefix or full branch name (e.g. `wasteland/scavenge-broken-pipes-404`).

## Usage

```yaml
name: Name PR Branch
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  name-branch:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Generate Apocalyptic Branch Name
        uses: ./.github/actions/nightly-pr-branch-namer
        with:
          prefix: "survival"
```
