use std::env;
use std::fs;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize, PartialEq, Eq)]
struct Item {
    name: String,
    weight: usize,
    value: usize,
}

/// Solve the 0/1 knapsack problem.
/// Returns the list of items that give the maximum total value without exceeding `capacity`.
fn knapsack(items: &[Item], capacity: usize) -> Vec<Item> {
    let n = items.len();
    // DP table: dp[i][w] = max value using first i items with weight limit w
    let mut dp = vec![vec![0usize; capacity + 1]; n + 1];
    for i in 0..n {
        let item = &items[i];
        for w in 0..=capacity {
            if item.weight > w {
                dp[i + 1][w] = dp[i][w];
            } else {
                let without = dp[i][w];
                let with = dp[i][w - item.weight] + item.value;
                dp[i + 1][w] = if with > without { with } else { without };
            }
        }
    }
    // Backtrack to find selected items
    let mut w = capacity;
    let mut selected = Vec::new();
    for i in (0..n).rev() {
        if dp[i + 1][w] != dp[i][w] {
            let item = &items[i];
            selected.push(item.clone());
            w -= item.weight;
        }
        if w == 0 { break; }
    }
    selected.reverse();
    selected
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() != 3 {
        eprintln!("Usage: {} <input_json> <capacity>", args[0]);
        std::process::exit(1);
    }
    let input_path = &args[1];
    let capacity: usize = args[2].parse().expect("Capacity must be a non‑negative integer");
    let data = fs::read_to_string(input_path).expect("Failed to read input file");
    let items: Vec<Item> = serde_json::from_str(&data).expect("Invalid JSON format");
    let selected = knapsack(&items, capacity);
    let names: Vec<String> = selected.iter().map(|i| i.name.clone()).collect();
    let output = serde_json::to_string(&names).expect("Failed to serialize output");
    println!("{}", output);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_simple_case() {
        // Mock rationale: deterministic small set to verify optimal selection
        let items = vec![
            Item { name: "canned beans".into(), weight: 2, value: 3 },
            Item { name: "rusty pipe".into(), weight: 5, value: 2 },
            Item { name: "goggles".into(), weight: 1, value: 5 },
            Item { name: "scrap metal".into(), weight: 3, value: 4 },
        ];
        let capacity = 5;
        let result = knapsack(&items, capacity);
        let names: Vec<&str> = result.iter().map(|i| i.name.as_str()).collect();
        // Expected optimal set: goggles (5) + canned beans (3) = value 8, weight 3
        assert_eq!(names, vec!["goggles", "canned beans"]);
    }

    #[test]
    fn test_no_items_fit() {
        // Mock rationale: capacity too low for any item
        let items = vec![
            Item { name: "heavy armor".into(), weight: 10, value: 20 },
        ];
        let capacity = 5;
        let result = knapsack(&items, capacity);
        assert!(result.is_empty());
    }

    #[test]
    fn test_all_items_fit() {
        // Mock rationale: capacity large enough to take everything
        let items = vec![
            Item { name: "water".into(), weight: 1, value: 2 },
            Item { name: "food".into(), weight: 2, value: 3 },
        ];
        let capacity = 10;
        let result = knapsack(&items, capacity);
        let names: Vec<&str> = result.iter().map(|i| i.name.as_str()).collect();
        assert_eq!(names, vec!["water", "food"]);
    }
}
