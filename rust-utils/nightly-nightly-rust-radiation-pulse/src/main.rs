use std::env;

pub fn filter_telemetry(readings: &[f64], threshold: f64) -> Vec<f64> {
    readings
        .iter()
        .cloned()
        .filter(|&r| r <= threshold)
        .collect()
}

pub fn calculate_average(readings: &[f64]) -> f64 {
    if readings.is_empty() {
        return 0.0;
    }
    let sum: f64 = readings.iter().sum();
    sum / readings.len() as f64
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let threshold = if args.len() > 1 {
        args[1].parse::<f64>().unwrap_or(100.0)
    } else {
        100.0
    };

    // Mock rationale: default sensor feed representing raw wasteland Geiger counter outputs
    let sample_readings = vec![12.5, 45.0, 105.2, 33.1, 204.8, 18.0];
    let filtered = filter_telemetry(&sample_readings, threshold);
    let avg = calculate_average(&filtered);

    println!("Threshold: {}", threshold);
    println!("Filtered readings: {:?}", filtered);
    println!("Average safe radiation level: {:.2}", avg);
}
