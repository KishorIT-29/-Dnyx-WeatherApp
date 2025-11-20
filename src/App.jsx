import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(false);

  // Demo API key - Replace with your own from https://openweathermap.org/api
  const API_KEY = "895284fb2d2c50a520ea537456963d9c";

  const fetchWeather = async (q = city) => {
    if (!q) return alert("Enter a city name");
    setLoading(true);
    try {
      const res1 = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${q}&appid=${API_KEY}&units=metric`
      );
      const w = await res1.json();
      if (res1.status !== 200) {
        setWeather(null);
        setForecast([]);
        setLoading(false);
        alert(w.message || "City not found");
        return;
      }

      const res2 = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${q}&appid=${API_KEY}&units=metric`
      );
      const f = await res2.json();

      setWeather(w);
      // take daily snapshots (every 8 entries == ~24h)
      const daily = (f.list || []).filter((_, i) => i % 8 === 0).slice(0, 5);
      setForecast(daily);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen relative overflow-hidden">
      {/* animated clouds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="cloud w-96 h-36 left-[-30%] top-10 animate-clouds"></div>
        <div className="cloud w-80 h-28 left-[-20%] top-40 animate-clouds-slow"></div>
        <div className="cloud w-60 h-24 left-[-10%] top-64 animate-clouds opacity-50"></div>
      </div>

      <Sidebar onCitySelect={(c) => { setCity(c); fetchWeather(c); }} />

      <main className="ml-64 p-10 w-full">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold drop-shadow-xl">Dnyx Weather Dashboard</h1>
              <p className="text-white/70 mt-1">Real-time weather & 5-day forecast</p>
            </div>
            <div className="hide-sm text-sm text-white/70">Built with React & Tailwind</div>
          </div>

          <SearchBar
            city={city}
            setCity={setCity}
            onSearch={() => fetchWeather()}
            onToggleUnit={() => setUnit((u) => (u === "C" ? "F" : "C"))}
            unit={unit}
          />

          {loading && <Loader />}

          {weather && (
            <>
              <section>
                <WeatherCard weather={weather} unit={unit} />
              </section>

              <section>
                <h2 className="text-2xl font-semibold mt-8 mb-4">5-Day Forecast</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {forecast.map((d, i) => (
                    <ForecastCard key={i} day={d} unit={unit} />
                  ))}
                </div>
              </section>
            </>
          )}

          {!weather && !loading && (
            <div className="text-center text-white/70 mt-8">Search a city to display weather.</div>
          )}
        </div>
      </main>
    </div>
  );
}
