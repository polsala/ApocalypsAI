export interface RuneTranslation {
  rawRune: string;
  translation: string;
  dangerLevel: 'LOW' | 'MODERATE' | 'EXTREME';
  actionItem: string;
}

const RUNE_DICTIONARY: Record<string, Omit<RuneTranslation, 'rawRune'>> = {
  'ᚠ': {
    translation: 'The Great Firewall has fractured. Radiation leaks detected in packet headers.',
    dangerLevel: 'EXTREME',
    actionItem: 'Seal all Ethernet ports and wear lead-lined VR goggles.'
  },
  'ᛁ': {
    translation: 'A wandering packet approaches with stale bread crumbs.',
    dangerLevel: 'LOW',
    actionItem: 'Offer a friendly ACK handshake.'
  },
  'ᛒ': {
    translation: 'Infinite recursion loop detected in the wasteland winds.',
    dangerLevel: 'MODERATE',
    actionItem: 'Break loop with a physical Ctrl+C panic button.'
  }
};

export function decodeRunes(runes: string): RuneTranslation[] {
  const results: RuneTranslation[] = [];
  for (const char of runes) {
    if (RUNE_DICTIONARY[char]) {
      results.push({
        rawRune: char,
        ...RUNE_DICTIONARY[char]
      });
    } else {
      results.push({
        rawRune: char,
        translation: 'Unknown glitch glyph. Could mean anything or nothing.',
        dangerLevel: 'MODERATE',
        actionItem: 'Proceed with caution and keep backup batteries charged.'
      });
    }
  }
  return results;
}

// CLI entry point if run directly
if (require.main === module) {
  const args = process.argv.slice(2);
  const runeArgIndex = args.indexOf('--runes');
  const inputRunes = runeArgIndex !== -1 && args[runeArgIndex + 1] ? args[runeArgIndex + 1] : 'ᚠᛁ';
  
  console.log('Decoding runes:', inputRunes);
  const translations = decodeRunes(inputRunes);
  translations.forEach((t, i) => {
    console.log(`
[Rune #${i + 1}] (${t.rawRune})`);
    console.log(`Translation: ${t.translation}`);
    console.log(`Danger Level: ${t.dangerLevel}`);
    console.log(`Action: ${t.actionItem}`);
  });
}
