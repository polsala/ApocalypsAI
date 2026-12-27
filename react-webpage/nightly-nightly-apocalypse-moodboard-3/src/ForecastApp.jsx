export function ForecastApp() {
  const weathers = ["Acid rain", "Radiation fog", "Solar flare", "Dust storm"];
  const emojis = ["☔️", "☢️", "🌞", "🌪️"];
  const tips = ["Stay indoors", "Wear protective gear", "Seek shade", "Cover your face"];

  const [forecast, setForecast] = React.useState("Click the button to generate a forecast.");

  const generate = () => {
    const idx = Math.floor(Math.random() * weathers.length);
    const result = `${weathers[idx]} ${emojis[idx]} - ${tips[idx]}`;
    setForecast(result);
  };

  return (
    <div style={{fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: "50px"}}>
      <h1>Post‑Apocalypse Weather Moodboard</h1>
      <p>{forecast}</p>
      <button onClick={generate}>Generate Forecast</button>
    </div>
  );
}
