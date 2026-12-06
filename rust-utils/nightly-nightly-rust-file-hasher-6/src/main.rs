use clap::Parser;
use sha1::{Digest, Sha1};
use sha2::{Sha256};
use md5::Md5;
use std::fs::File;
use std::io::{self, Read};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::thread;

/// A high-performance Rust CLI tool to generate various file hashes (MD5, SHA1, SHA256) with optional parallel processing.
#[derive(Parser, Debug)]
#[command(author, version, about, long_about = None)]
struct Args {
    /// Files to hash
    #[arg(required = true)]
    files: Vec<PathBuf>,

    /// Hashing algorithm to use (md5, sha1, sha256)
    #[arg(short, long, default_value = "sha256")]
    algorithm: String,

    /// Number of threads for parallel processing
    #[arg(short, long)]
    parallel: Option<usize>,
}

#[derive(Debug, Clone)]
struct FileHashResult {
    file_path: PathBuf,
    hash: String,
    algorithm: String,
}

fn calculate_hash<R: Read>(mut reader: R, algorithm: &str) -> io::Result<String> {
    let mut buffer = Vec::new();
    reader.read_to_end(&mut buffer)?;

    match algorithm {
        "md5" => {
            let mut hasher = Md5::new();
            hasher.update(&buffer);
            Ok(format!("{:x}", hasher.finalize()))
        }
        "sha1" => {
            let mut hasher = Sha1::new();
            hasher.update(&buffer);
            Ok(format!("{:x}", hasher.finalize()))
        }
        "sha256" => {
            let mut hasher = Sha256::new();
            hasher.update(&buffer);
            Ok(format!("{:x}", hasher.finalize()))
        }
        _ => Err(io::Error::new(io::ErrorKind::InvalidInput, "Unsupported algorithm"))
    }
}

fn main() -> io::Result<()> {
    let args = Args::parse();

    let num_threads = args.parallel.unwrap_or_else(|| num_cpus::get());
    let files_arc = Arc::new(args.files);
    let results: Arc<Mutex<Vec<FileHashResult>>> = Arc::new(Mutex::new(Vec::new()));

    let mut handles = vec![];

    for i in 0..num_threads {
        let files_clone = Arc::clone(&files_arc);
        let results_clone = Arc::clone(&results);
        let algorithm = args.algorithm.clone();

        let handle = thread::spawn(move || {
            let mut file_index = i;
            while file_index < files_clone.len() {
                let file_path = &files_clone[file_index];
                match File::open(file_path) {
                    Ok(file) => {
                        match calculate_hash(file, &algorithm) {
                            Ok(hash) => {
                                let result = FileHashResult {
                                    file_path: file_path.clone(),
                                    hash,
                                    algorithm: algorithm.clone(),
                                };
                                results_clone.lock().unwrap().push(result);
                            }
                            Err(e) => {
                                eprintln!("Error hashing {:?}: {}", file_path, e);
                            }
                        }
                    }
                    Err(e) => {
                        eprintln!("Error opening {:?}: {}", file_path, e);
                    }
                }
                file_index += num_threads;
            }
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    let mut sorted_results = results.lock().unwrap().clone();
    sorted_results.sort_by(|a, b| a.file_path.cmp(&b.file_path));

    for result in sorted_results {
        println!("{}: {} ({})", result.file_path.display(), result.hash, result.algorithm);
    }

    Ok(())
}
