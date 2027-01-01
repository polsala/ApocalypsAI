# Nightly Ansible Container Triage

An automated Ansible playbook designed for post-collapse infrastructure recovery. It inspects local container runtime states, identifies zombie or stalled containers, collects diagnostic logs, and generates a structured survival report.

## Structure

- `container_triage.yml`: Main playbook orchestrating the inspection and log harvesting.
- `inventory.ini`: Default local-connection inventory for testing and execution.
- `templates/triage_report.j2`: Jinja2 template rendering the final JSON/text triage report.
- `tests/test_container_triage.yml`: Verification playbook ensuring safe execution and mock validation.

## Usage

```bash
ansible-playbook -i inventory.ini container_triage.yml
```
