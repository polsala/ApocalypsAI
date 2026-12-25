# Nightly Cryptic QR Generator

A tiny Rust CLI that turns any text into an ASCII QR code suitable for terminal display. Perfect for sharing secret messages in the wasteland without internet.

## Usage

```sh
cargo run --quiet -- <text>
```

or after building:

```sh
./nightly-cryptic-qr "Hello, survivor!"
```

### Options

- `-h`, `--help` – Show help information.

## Example

```sh
$ nightly-cryptic-qr "Apocalypse"
█████████████
█ █ █   █ █ █
█ █ █ █ █ █ █
... (output continues)
```

## License

MIT
