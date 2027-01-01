# Nightly Ansible Port Warden

An autonomous Ansible configuration management playbook designed to audit active network listening ports against a strict wasteland survival whitelist. Any rogue or unauthorized service binding to ports is immediately flagged and logged for quarantine.

## Structure
- `port_warden.yml`: The main Ansible playbook.
- `inventory.ini`: Localhost/target inventory.
- `vars/whitelist.yml`: Approved listening ports and services.
- `templates/port_report.j2`: Jinja2 template generating the post-audit report.
- `tests/test_port_warden.yml`: Automated playbook validation test.

## Usage
```bash
ansible-playbook -i inventory.ini port_warden.yml
```
