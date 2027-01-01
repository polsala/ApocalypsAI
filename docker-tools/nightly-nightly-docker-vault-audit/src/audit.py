import os
import sys
import math
import json

def calculate_entropy(data: str) -> float:
    """Calculates Shannon entropy of a string to measure secret randomness."""
    if not data:
        return 0.0
    entropy = 0.0
    length = len(data)
    freq = {char: data.count(char) for char in set(data)}
    for count in freq.values():
        prob = count / length
        entropy -= prob * math.log2(prob)
    return entropy

def audit_environment() -> dict:
    """Audits current environment variables for exposed secrets or weak values."""
    results = {}
    sensitive_keywords = ['KEY', 'SECRET', 'PASSWORD', 'TOKEN', 'VAULT']
    
    for key, value in os.environ.items():
        if any(keyword in key.upper() for keyword in sensitive_keywords):
            entropy = calculate_entropy(value)
            status = "STRONG" if entropy > 3.0 else "WEAK"
            results[key] = {
                "length": len(value),
                "entropy": round(entropy, 2),
                "status": status
            }
    return results

def main():
    print("Starting Wasteland Docker Vault Audit...")
    audit_data = audit_environment()
    report = {
        "status": "success",
        "secrets_audited": len(audit_data),
        "details": audit_data
    }
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    main()
