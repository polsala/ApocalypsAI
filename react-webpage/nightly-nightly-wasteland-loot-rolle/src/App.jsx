import React, { useState } from 'react';

const LOOT_DATABASE = [
  { id: 1, name: 'Rusted Pipe Pistol', category: 'Weapon', rarity: 'Common', desc: 'Shoots homemade 9mm with a 15% chance to backfire.' },
  { id: 2, name: 'Glowing Rad-Away Vial', category: 'Medical', rarity: 'Rare', desc: 'Flushes radiation out, but leaves a faint peppermint aftertaste.' },
  { id: 3, name: 'Pre-War Laptop (Cracked)', category: 'Tech', rarity: 'Epic', desc: 'Battery dead, but the hard drive might contain cat videos.' },
  { id: 4, name: 'Mystery Canned Meat', category: 'Food', rarity: 'Common', desc: 'Ingredients include soy, protein paste, and hope.' },
  { id: 5, name: 'Solar Hand-Crank Charger', category: 'Tech', rarity: 'Rare', desc: 'Generates 5V after 45 minutes of furious cranking.' },
  { id: 6, name: 'Plasma Cutlass', category: 'Weapon', rarity: 'Legendary', desc: 'Humming blade of superheated gas scavenged from an orbital drop.' },
  { id: 7, name: 'IODINE Tablets', category: 'Medical', rarity: 'Common', desc: 'Makes swamp water taste like swimming pool disinfectant.' }
];

export default function App() {
  const [currentLoot, setCurrentLoot] = useState(null);
  const [stash, setStash] = useState([]);
  const [filter, setFilter] = useState('All');

  const rollLoot = () => {
    const filtered = filter === 'All' ? LOOT_DATABASE : LOOT_DATABASE.filter(item => item.category === filter);
    if (filtered.length === 0) return;
    const randomIndex = Math.floor(Math.random() * filtered.length);
    setCurrentLoot(filtered[randomIndex]);
  };

  const addToStash = (item) => {
    if (!stash.some(i => i.id === item.id)) {
      setStash([...stash, item]);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-amber-500 p-6 font-mono">
      <div className="max-w-xl mx-auto border-2 border-amber-600/50 rounded-lg p-6 bg-neutral-950 shadow-2xl">
        <h1 className="text-2xl font-bold tracking-wider mb-2 text-center text-amber-400">WASTELAND LOOT RICE & ROLLER</h1>
        <p className="text-xs text-neutral-400 text-center mb-6">APOCALYPSAI SURVIVAL UTILITY V2</p>

        <div className="flex justify-center gap-2 mb-6">
          {['All', 'Weapon', 'Medical', 'Tech', 'Food'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 text-xs rounded border ${filter === cat ? 'bg-amber-600 text-neutral-950 border-amber-500 font-bold' : 'border-amber-800 text-amber-400 hover:bg-amber-950'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="text-center mb-6">
          <button
            onClick={rollLoot}
            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-6 py-3 rounded shadow-lg transition transform active:scale-95"
          >
            Scavenge & Roll Loot
          </button>
        </div>

        {currentLoot && (
          <div className="border border-amber-500/40 bg-neutral-900 p-4 rounded mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-lg text-amber-300">{currentLoot.name}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300">{currentLoot.rarity}</span>
            </div>
            <p className="text-xs text-neutral-300 mb-3">{currentLoot.desc}</p>
            <button
              onClick={() => addToStash(currentLoot)}
              className="text-xs bg-neutral-800 hover:bg-neutral-700 text-amber-400 border border-amber-600 px-3 py-1 rounded"
            >
              Stash Item
            </button>
          </div>
        )}

        <div className="border-t border-neutral-800 pt-4">
          <h2 className="text-sm font-bold text-amber-400 mb-2">Survivor Stash ({stash.length})</h2>
          {stash.length === 0 ? (
            <p className="text-xs text-neutral-500">No items in stash yet.</p>
          ) : (
            <ul className="space-y-1 text-xs">
              {stash.map(item => (
                <li key={item.id} className="flex justify-between bg-neutral-900 p-2 rounded border border-neutral-800">
                  <span>{item.name}</span>
                  <span className="text-neutral-500">{item.category}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
