# Nightly Workflow Linter

A robust GitHub Actions utility designed to audit, validate, and lint workflow files in your repository for security best practices, hardcoded secret risks, and obsolete action versions.

## Usage

Add the following step to your workflow:

```yaml
- name: Lint Workflows
  uses: ./github-actions/nightly-workflow-linter
  with:
    strict-mode: 'true'
```

## Features

- Scans `.github/workflows/*.yml` files.
- Detects unpinned action versions.
- Flags potential hardcoded tokens or risky permissions.
