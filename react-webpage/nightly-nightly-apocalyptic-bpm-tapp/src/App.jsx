import React, { useState } from 'react';

export default function App() {
  const [taps, setTaps] = useState([]);
  const [bpm, setBpm] = useState(0);

  const handleTap = () => {
    const now = Date.now();
    const recentTaps = [...taps.filter(t => now - t < 4000), now];
    setTaps(recentTaps);

    if (recentTaps.length > 1) {
      let intervals = [];
      for (let i = 1; i < recentTaps.length; i++) {
        intervals.push(recentTaps[i] - recentTaps[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBpm = Math.round(60000 / avgInterval);
      setBpm(calculatedBpm);
    } else {
      setBpm(0);
    }
  };

  const resetTaps = () => {
    setTaps([]);
    setBpm(0);
  };

  const getRating = (val) => {
    if (val === 0) return 'Awaiting Rhythm...';
    if (val < 60) return 'Shelter Stroll (Calm)';
    if (val < 100) return 'Scavenger March (Steady)';
    if (val < 140) return 'Raider Encounter (Elevated)';
    return 'Fallout Sprint (Panic Mode)!';
  };

  return (
    <div style={{ fontFamily: 'monospace', padding: '2rem', background: '#111', color: '#00ffcc', minHeight: '100vh' }}>
      <h1>[ApocalypsAI] BPM Tapper</h1>
      <p>Tap the button to gauge your pulse or marching rhythm against wasteland threats.</p>
      <div style={{ fontSize: '3rem', margin: '2rem 0', fontWeight: 'bold' }}>
        {bpm} BPM
      </div>
      <div style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#ff0055' }}>
        Status: {getRating(bpm)}
      </div>
      <button
        onClick={handleTap}
        style={{ padding: '1rem 2rem', fontSize: '1.5rem', background: '#00ffcc', color: '#111', border: 'none', cursor: 'pointer', marginRight: '1rem', fontWeight: 'bold'
      }}>
        TAP BEAT
      </button>
      <button
        onClick={resetTaps}
        style={{ padding: '1rem 2rem', fontSize: '1.5rem', background: '#333', color: '#fff', border: 'none', cursor: 'pointer'
      }}>
        Reset
      </button>
    </div>
  );
}
