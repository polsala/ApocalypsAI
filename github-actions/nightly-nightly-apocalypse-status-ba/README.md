# Apocalypse Status Badge Action

A GitHub Action that computes your repository's apocalypse survival readiness and generates a real-time SVG status badge.

## Usage

```yaml
- name: Generate Apocalypse Badge
  uses: ./github-actions/nightly-apocalypse-status-badge
  with:
    threat-level: 'High'
    output-path: '.github/badges/apocalypse.svg'
```

## Tests

Run workflow tests via act or node test runner.
