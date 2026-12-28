use clap::Parser;
use rand::Rng;
use std::time::{Duration, Instant};

#[derive(Parser, Debug)]
#[command(author, version, about, long_about = None)]
struct Args {
    #[arg(short, long, default_value = "127.0.0.1,8.8.8.8,1.1.1.1")]
    targets: String,

    #[arg(short, long, default_value_t = 3)]
    count: usize,
}

pub fn simulate_ping(target: &str, count: usize) -> Result<Vec<u64>, String> {
    if target.trim().is_empty() {
        return Err("Target cannot be empty".to_string());
    }
    let mut rng = rand::thread_rng();
    let mut latencies = Vec::with_capacity(count);
    
    for _ in 0..count {
        // Mock rationale: simulate network latency jitter without raw socket privileges
        let base_delay = match target {
            "8.8.8.8" => 15,
            "1.1.1.1" => 12,
            _ => 5,
        };
        let jitter: u64 = rng.gen_range(0..25);
        latencies.push(base_delay + jitter);
    }
    Ok(latencies)
}

fn main() {
    let args = Args::parse();
    let targets: Vec<&str> = args.targets.split(',').collect();
    
    println!("=== APOCALYPSE PING SURGE ===");
    for target in targets {
        let target = target.trim();
        println!("Pinging surge target: {}", target);
        match simulate_ping(target, args.count) {
            Ok(latencies) => {
                for (i, lat) in latencies.iter().enumerate() {
                    println!("  [{}] Reply from {}: time={}ms", i + 1, target, lat);
                }
            }
            Err(e) => println!("  Failed to ping {}: {}", target, e),
        }
    }
}
