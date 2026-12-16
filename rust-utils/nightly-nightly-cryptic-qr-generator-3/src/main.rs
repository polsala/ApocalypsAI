use clap::Parser;
mod lib;

#[derive(Parser)]
#[command(author, version, about, long_about = None)]
struct Args {
    /// Text to encode into a QR code
    text: String,
}

fn main() {
    let args = Args::parse();
    let qr = lib::generate_qr(&args.text);
    println!("{}", qr);
}
