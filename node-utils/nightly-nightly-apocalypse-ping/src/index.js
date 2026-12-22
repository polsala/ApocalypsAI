const stations = [
  { name: "Bunker-Alpha", host: "10.0.1.1", baseLatency: 15 },
  { name: "Radio-Free-Rust", host: "10.0.2.4", baseLatency: 45 },
  { name: "Scavenger-Hub", host: "10.0.9.9", baseLatency: 120 }
];

function simulatePing(station, randomGen = Math.random) {
  const jitter = Math.floor(randomGen() * 30);
  const latency = station.baseLatency + jitter;
  const status = latency < 100 ? "ONLINE" : "DEGRADED";
  return { name: station.name, host: station.host, latency, status };
}

function runDiagnostic(customStations = stations, randomGen = Math.random) {
  console.log("=== APOCALYPSE PING DIAGNOSTIC ===");
  return customStations.map(station => {
    const result = simulatePing(station, randomGen);
    console.log(`Pinging ${result.name} (${result.host}) -> Latency: ${result.latency}ms [${result.status}]`);
    return result;
  });
}

if (require.main === module) {
  runDiagnostic();
}

module.exports = { simulatePing, runDiagnostic, stations };
