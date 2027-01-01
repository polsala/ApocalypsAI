use std::env;

fn roll_dice(count: u32, sides: u32, modifier: i32, seed: u64) -> (i32, Vec<u32>) {
    let mut rolls = Vec::new();
    let mut total = modifier;
    let mut rng_state = seed;
    
    for _ in 0..count {
        // Simple Xorshift for offline deterministic pseudo-randomness
        rng_state ^= rng_state << 13;
        rng_state ^= rng_state >> 7;
        rng_state ^= rng_state << 17;
        
        let roll = ((rng_state % u64::from(sides)) + 1) as u32;
        rolls.push(roll);
        total += roll as i32;
    }
    
    (total, rolls)
}

fn parse_and_roll(expr: &str, seed: u64) -> Result<(i32, Vec<u32>), String> {
    let lower = expr.to_lowercase();
    let parts: Vec<&str> = lower.split('d').collect();
    if parts.len() != 2 {
        return Err("Invalid format. Use NdS[+/-MOD] e.g. 3d6+2".to_string());
    }
    
    let count: u32 = parts[0].parse().map_err(|_| "Invalid dice count")?;
    
    let remainder = parts[1];
    let mut sides_str = remainder;
    let mut modifier: i32 = 0;
    
    if let Some(idx) = remainder.find('+') {
        sides_str = &remainder[..idx];
        modifier = remainder[idx+1..].parse().map_err(|_| "Invalid modifier")?;
    } else if let Some(idx) = remainder.find('-') {
        sides_str = &remainder[..idx];
        modifier = -(remainder[idx+1..].parse().map_err(|_| "Invalid modifier")?);
    }
    
    let sides: u32 = sides_str.parse().map_err(|_| "Invalid dice sides")?;
    Ok(roll_dice(count, sides, modifier, seed))
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let expr = if args.len() > 1 { &args[1] } else { "2d6+3" };
    let seed = 42_u64;
    
    match parse_and_roll(expr, seed) {
        Ok((total, rolls)) => {
            println!("Expression: {}", expr);
            println!("Rolls: {:?}", rolls);
            println!("Total: {}", total);
        }
        Err(e) => {
            eprintln!("Error: {}", e);
            std::process::exit(1);
        }
    }
}
