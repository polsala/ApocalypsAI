# Action Drift Sentry

An automated GitHub Action designed to protect your repository workflows from silent security drift and unauthorized privilege escalations.

## Usage

```yaml
name: Security Drift Check
on: [pull_request]

jobs:
  sentry:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4
      - name: Run Action Drift Sentry
        uses: ./github-actions/nightly-action-drift-sentry
        with:
          strict-mode: 'true'
```
