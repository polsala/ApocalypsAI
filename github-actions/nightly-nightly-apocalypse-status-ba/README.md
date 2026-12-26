# Apocalypse Status Badge

An automated GitHub Action that generates a whimsical SVG badge indicating the current wasteland anomaly and threat level for your project repository.

## Usage

```yaml
steps:
  - uses: actions/checkout@v4
  - name: Generate Status Badge
    uses: ./github-actions/nightly-apocalypse-status-badge
    with:
      threat-level: "High"
      anomaly-type: "Temporal Rift"
```
