pub fn generate_qr(text: &str) -> String {
    use qrcode::QrCode;
    use qrcode::render::unicode;
    // Create QR code from the input text; unwrap is safe for valid UTF-8 strings
    let code = QrCode::new(text.as_bytes()).unwrap();
    // Render using dense 1x2 Unicode blocks, dark = '█', light = space
    code.render::<unicode::Dense1x2>()
        .dark_color('█')
        .light_color(' ')
        .build()
}
