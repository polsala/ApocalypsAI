import React from 'react';

const tips: string[] = [
  "Always keep a water filter handy.",
  "Never trust a silent radio.",
  "Carry a multi‑tool at all times.",
  "Know the direction of the nearest safe zone.",
  "Store food in airtight containers.",
  "Learn basic first‑aid techniques.",
  "Map out evacuation routes before you need them.",
  "Keep a portable solar charger.",
  "Maintain a fire‑starting kit.",
  "Practice silent movement."
];

/**
 * Deterministically selects a tip based on the supplied date.
 * The calculation uses the number of whole days since the Unix epoch.
 */
export function getTipForDate(date: Date): string {
  const msPerDay = 24 * 60 * 60 * 1000;
  const dayNumber = Math.floor(date.getTime() / msPerDay);
  return tips[dayNumber % tips.length];
}

export default function App() {
  const [tip, setTip] = React.useState<string>('');

  React.useEffect(() => {
    const today = new Date(Date.now());
    setTip(getTipForDate(today));
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Apocalypse Survival Calendar</h1>
      <p>{tip}</p>
    </div>
  );
}
