// Mock rationale: Unit tests verify assessment logic offline without real hardware sensors.
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_pulse_assessment() {
        let report = PulseReport::assess();
        assert!(report.cpu_temp_sim > 0.0);
        assert!(report.readiness_score <= 100);
        assert!(!report.status_summary().is_empty());
    }
}
