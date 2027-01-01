import React, { useState, useEffect } from 'react';

const MORSE_MAP = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.',
  'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---',
  'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---',
  'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-',
  'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--',
  'Z': '--..', ' ': '/'
};

export function textToMorse(text) {
  return text.toUpperCase()
    .split('')
    .map(char => MORSE_MAP[char] || char)
    .join(' ');
}

export function generateStaticTransmission(freq) {
  const messages = [
    'SOS WATER FOUND AT SECTOR 7',
    'RUN THE MACHINES ARE AWAKE',
    'CLEAR SKIES NORTH OF THE ASHES',
    'ANYONE OUT THERE OVER'
  ];
  const index = Math.floor(freq % messages.length);
  return messages[index];
}

export default function App() {
  const [frequency, setFrequency] = useState(104.5);
  const [inputMessage, setInputMessage] = useState('SOS SURVIVORS REMAIN');
  const [morseOutput, setMorseOutput] = useState('');
  const [transmission, setTransmission] = useState('');

  useEffect(() => {
    setMorseOutput(textToMorse(inputMessage));
  }, [inputMessage]);

  useEffect(() => {
    setTransmission(generateStaticTransmission(frequency));
  }, [frequency]);

  return (
    <div className="p-6 max-w-xl mx-auto bg-gray-900 text-green-400 font-mono rounded-lg shadow-xl">
      <h1 className="text-2xl font-bold mb-4 text-center border-b border-green-700 pb-2">
        [APOCALYPSAI SIGNAL PULSE]
      </h1>

      <div className="mb-6">
        <label className="block mb-2 font-semibold">
          Frequency Tuner: {frequency.toFixed(1)} MHz
        </label>
        <input
          type="range"
          min="88.0"
          max="108.0"
          step="0.1"
          value={frequency}
          onChange={(e) => setFrequency(parseFloat(e.target.value))}
          className="w-full accent-green-500 cursor-pointer"
        />
        <div className="mt-2 p-3 bg-gray-800 rounded border border-green-800">
          <span className="text-xs text-gray-500 block">INCOMING TRANSMISSION:</span>
          <p className="text-lg font-bold animate-pulse">{transmission}</p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold">Broadcast Message:</label>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className="w-full p-2 bg-black border border-green-700 rounded text-green-400 focus:outline-none focus:border-green-400"
        />
      </div>

      <div className="p-3 bg-black border border-green-800 rounded">
        <span className="text-xs text-gray-500 block">MORSE EQUIVALENT:</span>
        <p className="break-words text-sm tracking-widest mt-1">{morseOutput}</p>
      </div>
    </div>
  );
}
