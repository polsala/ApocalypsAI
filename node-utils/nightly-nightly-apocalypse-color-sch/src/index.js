/*
 * nightly‑apocalypse‑color‑scheme
 * Generate a 5‑color hex palette based on a radiation level (0‑10).
 * No external dependencies – pure JavaScript.
 */

/**
 * Clamp a number between min and max.
 */
function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

/**
 * Convert HSV to RGB.
 * h in [0, 360), s and v in [0, 1].
 * Returns an object {r, g, b} where each component is 0‑255.
 */
function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1, g1, b1;
  if (h < 60) {
    r1 = c; g1 = x; b1 = 0;
  } else if (h < 120) {
    r1 = x; g1 = c; b1 = 0;
  } else if (h < 180) {
    r1 = 0; g1 = c; b1 = x;
  } else if (h < 240) {
    r1 = 0; g1 = x; b1 = c;
  } else if (h < 300) {
    r1 = x; g1 = 0; b1 = c;
  } else {
    r1 = c; g1 = 0; b1 = x;
  }
  const r = Math.round((r1 + m) * 255);
  const g = Math.round((g1 + m) * 255);
  const b = Math.round((b1 + m) * 255);
  return { r, g, b };
}

/**
 * Convert an {r,g,b} object to a hex string like "#ff00aa".
 */
function rgbToHex({ r, g, b }) {
  const toHex = (n) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Generate a palette of 5 colors for a given radiation level.
 * @param {number} level - Integer from 0 (cool) to 10 (dangerous).
 * @returns {string[]} Array of hex color strings.
 */
function generatePalette(level) {
  const clamped = clamp(parseInt(level, 10), 0, 10);
  // Map level 0 → hue 240 (blue), level 10 → hue 0 (red)
  const baseHue = (1 - clamped / 10) * 240;
  const palette = [];
  for (let i = 0; i < 5; i++) {
    const hue = (baseHue + i * 20) % 360; // spread colors
    const rgb = hsvToRgb(hue, 1, 1); // full saturation & value
    palette.push(rgbToHex(rgb));
  }
  return palette;
}

// Export for programmatic use
module.exports = { generatePalette };

// CLI handling – only runs when executed directly
if (require.main === module) {
  const arg = process.argv[2];
  if (arg === undefined) {
    console.error('Usage: node src/index.js <radiation-level (0‑10)>');
    process.exit(1);
  }
  const palette = generatePalette(arg);
  console.log(JSON.stringify(palette));
}
