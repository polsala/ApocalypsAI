# Docker Vault Auditor (nightly-docker-vault-audit)

A whimsical yet useful containerized utility that inspects environment secrets, configuration files, and volume mounts inside Docker containers to ensure your wasteland survival vault is securely locked against temporal anomalies and digital raiders.

## Features
- Scans container environment variables for weak or default passwords.
- Computes entropy scores on secrets to ensure high randomness.
- Generates an offline-safe JSON audit report.

## Running the Container
```bash
docker build -t nightly-docker-vault-audit .
docker run --rm -v /path/to/vault:/vault:ro nightly-docker-vault-audit
```

## Running Tests
```bash
python3 -m unittest tests/test_vault_audit.py
```
