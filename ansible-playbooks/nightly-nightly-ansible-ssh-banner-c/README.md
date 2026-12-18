# Ansible SSH Banner Security & Compliance Auditor

An Ansible playbook designed to inspect remote SSH server configurations (`sshd_config`), verify whether warning banners are properly set, and generate a compliance report.

## Structure
- `ssh_banner_audit.yml`: The main playbook.
- `inventory.ini`: Sample inventory file.
- `templates/banner_report.j2`: Jinja2 template for the audit report.
- `tests/test_ssh_banner.yml`: Offline mock tests for validation.

## Usage
```bash
ansible-playbook -i inventory.ini ssh_banner_audit.yml
```
