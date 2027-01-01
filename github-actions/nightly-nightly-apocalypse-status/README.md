# Apocalypse Status Workflow

An automated resilience scoring and survival probability calculator for GitHub Actions.

## Usage

```yaml
name: Check Apocalypse Status
on: [push]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Status Check
        uses: ./.github/workflows/apocalypse_status.yml
```
