# Nightly Ansible Rogue Process Terminator

An automated Ansible playbook designed to scan managed nodes for resource-hogging or zombie processes that survived the digital apocalypse and terminate them according to configurable safety thresholds.

## Features
- Scans for CPU and memory over-utilization.
- Identifies orphaned zombie processes.
- Dry-run mode for safe previewing.
- Generates an HTML/JSON summary report of terminated threats.

## Usage

Run the playbook against your inventory:
```bash
ansible-playbook -i inventory.ini terminate_rogues.yml -e "dry_run=true"
```
