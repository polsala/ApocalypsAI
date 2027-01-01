import os
import sys
import yaml

def scan_workflows(workflows_dir=".github/workflows", strict=False):
    violations = []
    if not os.path.exists(workflows_dir):
        print(f"Directory {workflows_dir} not found. Skipping scan.")
        return 0

    for root, _, files in os.walk(workflows_dir):
        for file in files:
            if file.endswith((".yml", ".yaml")):
                path = os.path.join(root, file)
                try:
                    with open(path, "r", encoding="utf-8") as f:
                        data = yaml.safe_load(f)
                    if not data or "jobs" not in data:
                        continue
                    for job_id, job in data.get("jobs", {}).items():
                        steps = job.get("steps", [])
                        for step in steps:
                            uses = step.get("uses")
                            if uses and "@" not in uses:
                                violations.append(f"{path}: Job '{job_id}' uses action '{uses}' without a commit SHA pin.")
                            elif uses and not uses.endswith(tuple("0123456789abcdef")): 
                                # Simple heuristic for tag vs SHA pinning if strict
                                if strict and not any(c.isdigit() for c in uses.split("@")[-1]):
                                    violations.append(f"{path}: Job '{job_id}' uses tag instead of SHA for '{uses}'.")
                except Exception as e:
                    violations.append(f"{path}: Failed to parse YAML: {e}")

    if violations:
        print("\u26a0\ufe0f Action Drift Sentry detected security drift:")
        for v in violations:
            print(f"  - {v}")
        return 1
    
    print("\u2728 All workflows passed security drift inspection!")
    return 0

if __name__ == "__main__":
    strict_flag = "--strict" in sys.argv and "true" in sys.argv[sys.argv.index("--strict") + 1].lower()
    sys.exit(scan_workflows(strict=strict_flag))
