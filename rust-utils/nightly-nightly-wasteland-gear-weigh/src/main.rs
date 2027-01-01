use std::env;
use std::fs;
use serde::Deserialize;

#[derive(Deserialize)]
struct Item {
    name: String,
    weight: f64,
}

fn compute_total(items: &[Item]) -> f64 {
    items.iter().map(|i| i.weight).sum()
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        eprintln!("Usage: {} <items.json> [max_weight]", args[0]);
        std::process::exit(1);
    }
    let file_path = &args[1];
    let max_weight: f64 = if args.len() >= 3 {
        args[2].parse().unwrap_or(30.0)
    } else {
        30.0
    };
    let data = fs::read_to_string(file_path).expect("Failed to read file");
    let items: Vec<Item> = serde_json::from_str(&data).expect("Invalid JSON format");
    let total = compute_total(&items);
    println!("Total weight: {:.2} kg", total);
    if total > max_weight {
        println!("Warning: exceeds safe carrying capacity of {:.2} kg!", max_weight);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn test_compute_total() {
        let items = vec![
            Item { name: "Backpack".to_string(), weight: 2.5 },
            Item { name: "Water Bottle".to_string(), weight: 1.2 },
            Item { name: "Rifle".to_string(), weight: 4.0 },
        ];
        let total = compute_total(&items);
        assert!((total - 7.7).abs() < 1e-6);
    }
}
