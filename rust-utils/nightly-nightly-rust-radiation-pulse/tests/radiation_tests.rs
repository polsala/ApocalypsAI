use std::process::Command;

#[test]
fn test_radiation_evaluation_normal() {
    // Mock rationale: test safe radiation levels
    let monitor = nightly_rust_radiation_pulse::RadiationMonitor::new(100, 300);
    let status = monitor.evaluate_reading(120);
    assert!(status.contains("NORMAL"));
}

#[test]
fn test_radiation_evaluation_critical() {
    // Mock rationale: test lethal radiation levels triggering alarm
    let monitor = nightly_rust_radiation_pulse::RadiationMonitor::new(100, 300);
    let status = monitor.evaluate_reading(350);
    assert!(status.contains("CRITICAL"));
}

#[test]
fn test_pulse_simulation_determinism() {
    // Mock rationale: ensure deterministic offline calculation
    let monitor = nightly_rust_radiation_pulse::RadiationMonitor::new(100, 300);
    let p1 = monitor.simulate_pulse_intensity(123);
    let p2 = monitor.simulate_pulse_intensity(123);
    assert_eq!(p1, p2);
}
