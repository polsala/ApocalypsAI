use std::env;
use std::time::Duration;

pub struct RadiationMonitor {
    base_cpm: u32,
    threshold: u32,
}

impl RadiationMonitor {
    pub fn new(base_cpm: u32, threshold: u32) -> Self {
        Self { base_cpm, threshold }
    }

    pub fn evaluate_reading(&self, current_cpm: u32) -> &'s, str {
        if current_cpm >= self.threshold {
            "CRITICAL: HAZARDOUS RADIATION DETECTED! SEEK SHELTER IMMEDIATELY!"
        } else if current_cpm >= self.base_cpm * 2 {
            "WARNING: Elevated radiation levels observed."
        } else {
            "NORMAL: Background radiation within safe limits."
        }
    }

    pub fn simulate_pulse_intensity(&self, seed_val: u64) -> u32 {
        // Mock rationale: deterministic pseudo-random function for offline tests
        let simulated = (seed_val.wrapping_mul(1103515245).wrapping_add(12345)) % 500;
        (simulated as u32) + self.base_cpm / 2
    }
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let base_cpm = args.get(1).and_then(|s| s.parse().ok()).unwrap_or(100);
    let threshold = args.get(2).and_then(|s| s.parse().ok()).unwrap_or(250);

    let monitor = RadiationMonitor::new(base_cpm, threshold);
    println!("Initializing Geiger Counter... Base CPM: {}, Threshold: {}", base_cpm, threshold);
    
    let sample_cpm = monitor.simulate_pulse_intensity(42);
    println!("Current Reading: {} CPM", sample_cpm);
    println!("Status: {}", monitor.evaluate_reading(sample_cpm));
}
