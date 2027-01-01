# Rogue Process Terminator Playbook

An automated Ansible playbook designed for post-apocalyptic system administration to identify and terminate runaway CPU-hogging or zombie processes across your fleet.

## Features
- Scans remote hosts for processes exceeding CPU or memory thresholds
- Supports dry-run mode (`simulate: true`) for safe auditing
- Generates a local audit report of terminated processes

## Usage
```bash
ansible-playbook -i inventory.ini terminate_rogues.yml -e "simulate=true"
```
