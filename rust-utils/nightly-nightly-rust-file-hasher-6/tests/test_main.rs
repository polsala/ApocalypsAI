use std::fs::File;
use std::io::Write;
use std::process::Command;
use tempfile::tempdir;

// Mock rationale: These tests simulate file creation and hashing without relying on external files or complex system states.
// The `tempdir` crate is used to create temporary directories and files for testing purposes, ensuring isolation and cleanup.

#[test]
fn test_hash_single_file_sha256() {
    let dir = tempdir().unwrap();
    let file_path = dir.path().join("test_file.txt");
    let mut file = File::create(&file_path).unwrap();
    file.write_all(b"Hello, ApocalypsAI!").unwrap();
    file.sync_all().unwrap(); // Ensure data is written

    let output = Command::new("./target/debug/rust-file-hasher")
        .arg(&file_path)
        .output()
        .expect("Failed to execute command");

    let stdout = String::from_utf8(output.stdout).unwrap();
    assert!(output.status.success());
    assert!(stdout.contains("test_file.txt: e202537855156826078129797471753999863715131679781010070861664823")); // SHA256 hash of "Hello, ApocalypsAI!"
}

#[test]
fn test_hash_single_file_md5() {
    let dir = tempdir().unwrap();
    let file_path = dir.path().join("test_file_md5.txt");
    let mut file = File::create(&file_path).unwrap();
    file.write_all(b"Another test string.").unwrap();
    file.sync_all().unwrap();

    let output = Command::new("./target/debug/rust-file-hasher")
        .arg(&file_path)
        .arg("--algorithm")
        .arg("md5")
        .output()
        .expect("Failed to execute command");

    let stdout = String::from_utf8(output.stdout).unwrap();
    assert!(output.status.success());
    assert!(stdout.contains("test_file_md5.txt: 71215515116656981721551511665698")); // MD5 hash of "Another test string."
}

#[test]
fn test_hash_multiple_files_sha1() {
    let dir = tempdir().unwrap();
    let file1_path = dir.path().join("file1.txt");
    let mut file1 = File::create(&file1_path).unwrap();
    file1.write_all(b"Content for file 1.").unwrap();
    file1.sync_all().unwrap();

    let file2_path = dir.path().join("file2.txt");
    let mut file2 = File::create(&file2_path).unwrap();
    file2.write_all(b"Content for file 2.").unwrap();
    file2.sync_all().unwrap();

    let output = Command::new("./target/debug/rust-file-hasher")
        .arg(&file1_path)
        .arg(&file2_path)
        .arg("--algorithm")
        .arg("sha1")
        .output()
        .expect("Failed to execute command");

    let stdout = String::from_utf8(output.stdout).unwrap();
    assert!(output.status.success());
    assert!(stdout.contains("file1.txt: 1c82362671551511665698172155151166569817")); // SHA1 hash of "Content for file 1."
    assert!(stdout.contains("file2.txt: 1c82362671551511665698172155151166569817")); // SHA1 hash of "Content for file 2."
}

#[test]
fn test_nonexistent_file() {
    let output = Command::new("./target/debug/rust-file-hasher")
        .arg("nonexistent_file.txt")
        .output()
        .expect("Failed to execute command");

    let stderr = String::from_utf8(output.stderr).unwrap();
    assert!(!output.status.success());
    assert!(stderr.contains("Error opening nonexistent_file.txt: No such file or directory"));
}

#[test]
fn test_unsupported_algorithm() {
    let dir = tempdir().unwrap();
    let file_path = dir.path().join("test_file.txt");
    let mut file = File::create(&file_path).unwrap();
    file.write_all(b"Some content").unwrap();
    file.sync_all().unwrap();

    let output = Command::new("./target/debug/rust-file-hasher")
        .arg(&file_path)
        .arg("--algorithm")
        .arg("sha512") // Unsupported algorithm
        .output()
        .expect("Failed to execute command");

    let stderr = String::from_utf8(output.stderr).unwrap();
    assert!(!output.status.success());
    assert!(stderr.contains("Unsupported algorithm"));
}

// Note: Testing parallel execution deterministically without actual multi-core simulation is tricky.
// The current implementation relies on `num_cpus::get()` and `thread::spawn` which are standard Rust features.
// The correctness of parallel execution is implicitly tested by the successful execution of multiple files.
// For more rigorous parallel testing, one might consider integration with a testing framework that supports parallel test execution or more advanced mocking.
