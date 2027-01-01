# Rogue Process Hunter

An Ansible playbook designed for post-apocalyptic system resource management. It detects and terminates rogue processes consuming excessive CPU or Memory beyond safe operational thresholds.

## Requirements
- Ansible >= 2.10
- Target nodes running Linux

## Usage
```bash
ansible-playbook -i inventory.ini rogue_hunter.yml
```

## Configuration
Adjust limits in `vars/thresholds.yml` (CPU limit percentage, Memory limit percentage).
