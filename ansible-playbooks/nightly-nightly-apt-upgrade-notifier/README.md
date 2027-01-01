# nightly-apt-upgrade-notifier

## Overview

A whimsical yet practical Ansible playbook that **simulates** checking for available APT package upgrades on a Debian/Ubuntu system and writes the results to `/tmp/upgrade_report.txt`.

The simulation avoids requiring root privileges or an actual package manager, making the playbook safe to run in any CI environment.

## Files

- `src/upgrade_notifier.yml` – The main playbook.
- `inventory.ini` – Simple local inventory.
- `tests/test_upgrade_notifier.yml` – Automated test that validates the report file is created and contains expected content.

## Usage

```bash
ansible-playbook -i inventory.ini src/upgrade_notifier.yml
```

After execution, inspect the report:

```bash
cat /tmp/upgrade_report.txt
```

You should see a line starting with `Inst`, indicating a simulated upgradable package.

## Why this utility?

* **Whimsical** – It pretends to perform a system upgrade without actually changing anything.
* **Useful** – Demonstrates how to capture command output and write it to a file using Ansible, a pattern common in real‑world automation.
* **Self‑contained** – No external dependencies; runs entirely on the local host.
