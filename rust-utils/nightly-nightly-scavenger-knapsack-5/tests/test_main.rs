use std::process::Command;
use std::fs::{self, File};
use std::io::Write;

#[test]
fn cli_returns_expected_output() {
    // Mock rationale: create a temporary JSON file, invoke the binary, and check stdout
    let json_content = r#"[
        {"name": "canned beans", "weight": 2, "value": 3},
        {"name": "rusty pipe", "weight": 5, "value": 2},
        {"name": "goggles", "weight": 1, "value": 5},
        {"name": "scrap metal", "weight": 3, "value": 4}
    ]"#;
    let tmp_dir = tempfile::tempdir().expect("tempdir failed");
    let json_path = tmp_dir.path().join("inventory.json");
    let mut file = File::create(&json_path).expect("create file");
    file.write_all(json_content.as_bytes()).expect("write json");

    // Build the binary first (debug build is fine for test)
    let build_status = Command::new("cargo")
        .args(&["build"])
        .status()
        .expect("cargo build failed");
    assert!(build_status.success(), "cargo build should succeed");

    // Run the compiled binary
    let binary_path = "target/debug/nightly-scavenger-knapsack";
    let output = Command::new(binary_path)
        .args(&[json_path.to_str().unwrap(), "5"])
        .output()
        .expect("failed to execute binary");
    assert!(output.status.success(), "binary should exit 0");
    let stdout = String::from_utf8_lossy(&output.stdout);
    // Expected selection: goggles and canned beans (order preserved by algorithm)
    assert_eq!(stdout.trim(), r#"[\"goggles\",\"canned beans\"]"#);
}
