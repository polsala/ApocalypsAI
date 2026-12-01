A high-performance command-line utility written in Rust for generating cryptographic hashes of files.

## Features

*   Supports MD5, SHA1, and SHA256 hashing algorithms.
*   Option to process multiple files in parallel for faster execution.
*   Clear and concise output.

## Installation

Ensure you have Rust and Cargo installed.

```bash
cargo install --git https://github.com/polsala/ApocalypsAI.git --branch main rust-file-hasher
```

Alternatively, you can build from source:

```bash
git clone https://github.com/polsala/ApocalypsAI.git
cd ApocalypsAI/rust-file-hasher
cargo build --release
```

The executable will be in `target/release/`.

## Usage

```bash
rust-file-hasher <file1> [<file2> ...] [--algorithm <md5|sha1|sha256>] [--parallel <num_threads>]
```

### Options

*   `<file1> [<file2> ...]` : One or more files to hash.
*   `--algorithm <md5|sha1|sha256>` : The hashing algorithm to use. Defaults to `sha256`.
*   `--parallel <num_threads>` : The number of threads to use for parallel processing. If not specified, the tool will use a sensible default based on your system's cores.

## Examples

Hash a single file using SHA256 (default):

```bash
rust-file-hasher my_document.txt
```

Hash multiple files using MD5:

```bash
rust-file-hasher file1.dat file2.dat --algorithm md5
```

Hash files in parallel using SHA1 with 4 threads:

```bash
rust-file-hasher large_file.iso another_file.zip --algorithm sha1 --parallel 4
```

## Contributing

Contributions are welcome! Please refer to the main ApocalypsAI repository for contribution guidelines.
