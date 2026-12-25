use rand::prelude::*;
use rand::distributions::WeightedIndex;

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let count: usize = if args.len() > 1 {
        args[1].parse().unwrap_or(10)
    } else {
        10
    };
    let mut rng = StdRng::from_entropy();
    let inventory = generate_inventory(count, &mut rng);
    for item in inventory {
        println!("- {}", item);
    }
}

fn generate_inventory(count: usize, rng: &mut impl Rng) -> Vec<String> {
    let items = vec![
        ("Canned Beans", 30u32),
        ("Bottled Water", 30),
        ("First Aid Kit", 15),
        ("Handgun", 10),
        ("Ammunition", 10),
        ("Radiation Suit", 5),
        ("Solar Charger", 5),
        ("Rare Artifact", 2),
    ];
    let (names, weights): (Vec<&str>, Vec<u32>) = items.iter().map(|(n, w)| (*n, *w)).unzip();
    let dist = WeightedIndex::new(&weights).unwrap();
    let mut result = Vec::new();
    for _ in 0..count {
        let idx = dist.sample(rng);
        result.push(names[idx].to_string());
    }
    result
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn deterministic_output() {
        let mut rng = StdRng::seed_from_u64(42);
        let inv = generate_inventory(5, &mut rng);
        let expected = vec![
            "Bottled Water",
            "Canned Beans",
            "First Aid Kit",
            "Canned Beans",
            "Handgun",
        ];
        assert_eq!(inv, expected);
    }
}
