use nightly_cryptic_qr::generate_qr;

#[test]
fn test_qr_contains_blocks() {
    // Generate QR for a simple string
    let output = generate_qr("test");
    // The QR code must contain at least one dark block character
    assert!(output.contains('█'));
    // Ensure only allowed characters appear (dark block, space, newline)
    for c in output.chars() {
        assert!(c == '█' || c == ' ' || c == '\n');
    }
}
