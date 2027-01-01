import os
import sys
import yaml

def lint_workflows(workflows_dir='.github/workflows', strict=False):
    errors = 0
    warnings = 0
    if not os.path.exists(workflows_dir):
        print(f"[INFO] No workflows directory found at {workflows_dir}. Skipping.")
        return 0

    for filename in os.listdir(workflows_dir):
        if filename.endswith('.yml') or filename.endswith('.yaml'):
            filepath = os.path.join(workflows_dir, filename)
            print(f"[LINT] Checking {filepath}...")
            try:
                with open(filepath, 'r') as f:
                    data = yaml.safe_load(f)
                if not data or 'jobs' not in data:
                    print(f"  [WARN] {filename}: Missing 'jobs' key or empty file.")
                    warnings += 1
                else:
                    for job_id, job in data.get('jobs', {}).items():
                        steps = job.get('steps', [])
                        for step in steps:
                            uses = step.get('uses')
                            if uses and '@' not in uses:
                                print(f"  [ERROR] {filename}: Action '{uses}' is not pinned with a SHA or version tag.")
                                errors += 1
            except Exception as e:
                print(f"  [ERROR] {filename}: Failed to parse YAML: {e}")
                errors += 1

    print(f"\nSummary: {errors} errors, {warnings} warnings.")
    if errors > 0 or (strict and warnings > 0):
        return 1
    return 0

if __name__ == '__main__':
    strict_arg = '--strict' in sys.argv and 'true' in sys.argv[sys.argv.index('--strict')+1].lower()
    sys.exit(lint_workflows(strict=strict_arg))
