const verses = [
  "Hush little coder, don't debugging weep,
  The server is down, but the void is deep.",
  "Twinkle twinkle little star,
  Garbage collection drifted afar.",
  "Rock-a-bye container in the cloud,
  When the disk fills up, do not scream aloud.",
  "Sleep, my sweet script, in the ashes of repo,
  No more merge conflicts, no more deployment echo."
];

function generateLullaby() {
  const index = Math.floor(Math.random() * verses.length);
  return verses[index];
}

if (require.main === module) {
  console.log("=== APOCALYPTIC LULLABY ===");
  console.log(generateLullaby());
}

module.exports = { generateLullaby, verses };
