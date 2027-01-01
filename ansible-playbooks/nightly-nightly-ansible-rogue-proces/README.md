# Ansible Rogue Process Terminator

An automated Ansible playbook designed to patrol wasteland clusters, identify rogue or resource-hogging processes exceeding CPU or memory thresholds, and gently coax them into termination.

## Structure
- `terminate_rogues.yml`: The main Ansible playbook.
- `inventory.ini`: Default inventory file.
- `vars/thresholds.yml`: Configurable limits for CPU and memory usage.
- `tests/test_terminate_rogues.yml`: Molecule/Ansible-based dry run test suite.

## Usage
```bash
ansible-playbook -i inventory.ini terminate_rogues.yml
```
