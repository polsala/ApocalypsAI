# nightly-server-survival-kit

An Ansible playbook to provision essential survival tools and configurations on a server, ensuring it's apocalypse-ready with basic utilities, firewall, and a custom Message of the Day (MOTD).

## Summary

In the unpredictable world of the ApocalypsAI, ensuring your servers are resilient and self-sufficient is paramount. The `nightly-server-survival-kit` is an Ansible playbook designed to transform any Debian-based server into a robust, "apocalypse-ready" node. It installs critical command-line utilities, configures a basic firewall, sets up a placeholder for daily backups, and greets users with an encouraging, custom MOTD. It also includes a task to periodically clean up old logs and temporary files, keeping your server lean and efficient.

## Features

*   **Essential Utilities**: Installs `htop`, `tmux`, `git`, `jq`, `curl`, `wget`, `vim`, and `ufw`.
*   **Basic Firewall**: Configures and enables UFW (Uncomplicated Firewall) to deny incoming connections by default, while allowing SSH.
*   **Custom MOTD**: Sets a whimsical-yet-motivational Message of the Day, including dynamic server information.
*   **Backup Placeholder**: Creates an executable script placeholder for your daily backup routines.
*   **Digital Declutter**: Cleans up old log files and temporary data to free up disk space.

## Usage

### Prerequisites

*   Ansible installed on your control machine.
*   SSH access to your target server(s) with `sudo` privileges.
*   Target servers should be Debian-based (e.g., Ubuntu, Debian).

### Running the Playbook

1.  **Clone the repository (if not already done):**
    ```bash
    git clone https://github.com/polsala/ApocalypsAI.git
    cd ApocalypsAI/ansible-playbooks/nightly-server-survival-kit
    ```

2.  **Edit the `src/inventory.ini` file:**
    Replace `localhost` with the IP address or hostname of your target server(s).
    ```ini
    [survival_servers]
    your_server_ip_or_hostname ansible_user=your_ssh_user
    # Example:
    # my_apocalypse_server ansible_user=ubuntu
    ```
    If running on `localhost` for testing, ensure `ansible_connection=local` is set.

3.  **Run the playbook:**
    ```bash
    ansible-playbook -i src/inventory.ini src/survival_kit.yml
    ```
    Ansible will connect to your specified servers, install the necessary packages, configure UFW, update the MOTD, create the backup script, and perform cleanup.

### Customization

*   **`src/vars/main.yml`**: Modify `survival_packages`, `survival_motd_message`, `survival_cleanup_paths`, and `survival_backup_script_path` to suit your specific needs.
*   **`src/motd.j2`**: Customize the Jinja2 template for the Message of the Day.

## Testing

This utility includes a self-contained test playbook that runs against `localhost` to ensure its functionality for file-based operations.

### Running Tests

1.  Navigate to the utility's directory:
    ```bash
    cd ApocalypsAI/ansible-playbooks/nightly-server-survival-kit
    ```

2.  Run the test playbook:
    ```bash
    ansible-playbook -i tests/inventory_test.ini tests/test_survival_kit.yml
    ```

### Test Details and Mock Rationale

The `test_survival_kit.yml` playbook performs the following:

*   **Syntax Check**: Ensures the main playbook is syntactically correct.
*   **File-based Operations**: Creates a temporary directory and simulates the MOTD, backup script creation, and cleanup tasks within this isolated environment. It then asserts the correct state of these temporary files (e.g., MOTD content, backup script existence and permissions, cleanup file removal).
*   **Mock Rationale**: For system-level changes like package installation (`apt`) and UFW configuration, a true functional test requires a live system or a containerized environment (like Docker or Molecule). To maintain an "offline" and "deterministic" test suite as per ApocalypsAI requirements, these tasks are not executed in the test playbook. Instead, the test focuses on the file-based modifications, which can be reliably tested locally. The presence and basic configuration of package/UFW tasks are implicitly validated by Ansible's syntax check and can be further verified by running the main playbook in `--check --diff` mode on a target system to confirm idempotency.
