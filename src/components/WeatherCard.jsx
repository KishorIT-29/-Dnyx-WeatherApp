import React from "react";

export default function WeatherCard({ weather, unit }) {
    if (!weather) return null;

    const convertTemp = (temp) => {
        if (unit === "F") {
            return Math.round((temp * 9) / 5 + 32);
        }
        return Math.round(temp);
    };

    const getWeatherIcon = (main) => {
        const icons = {
            Clear: "☀️",
            Clouds: "☁️",
            Rain: "🌧️",
            Drizzle: "🌦️",
            Thunderstorm: "⛈️",
            Snow: "❄️",
            Mist: "🌫️",
            Smoke: "🌫️",
            Haze: "🌫️",
            Dust: "🌫️",
            Fog: "🌫️",
            Sand: "🌫️",
            Ash: "🌫️",
            Squall: "💨",
            Tornado: "🌪️"
        };
        return icons[main] || "🌤️";
    };

    const temp = convertTemp(weather.main.temp);
    const feelsLike = convertTemp(weather.main.feels_like);
    const icon = getWeatherIcon(weather.weather[0].main);

    return (
        <div className="glass p-8 rounded-3xl hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h3 className="text-3xl font-bold mb-1">
                        {weather.name}, {weather.sys.country}
                    </h3>
                    <p className="text-white/60 capitalize">
                        {weather.weather[0].description}
                    </p>
                </div>
                <span className="text-6xl">{icon}</span>
            </div>

            <div className="mb-6">
                <div className="text-7xl font-bold mb-2">
                    {temp}°{unit}
                </div>
                <p className="text-white/60">
                    Feels like {feelsLike}°{unit}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div className="glass p-4 rounded-xl">
                    <p className="text-white/60 text-sm mb-1">Humidity</p>
                    <p className="text-2xl font-semibold">💧 {weather.main.humidity}%</p>
                </div>
                <div className="glass p-4 rounded-xl">
                    <p className="text-white/60 text-sm mb-1">Wind Speed</p>
                    <p className="text-2xl font-semibold">💨 {weather.wind.speed} m/s</p>
                </div>
                <div className="glass p-4 rounded-xl">
                    <p className="text-white/60 text-sm mb-1">Pressure</p>
                    <p className="text-2xl font-semibold">🌡️ {weather.main.pressure} hPa</p>
                </div>
                <div className="glass p-4 rounded-xl">
                    <p className="text-white/60 text-sm mb-1">Visibility</p>
                    <p className="text-2xl font-semibold">👁️ {(weather.visibility / 1000).toFixed(1)} km</p>
                </div>
            </div>
        </div>
    );
}
