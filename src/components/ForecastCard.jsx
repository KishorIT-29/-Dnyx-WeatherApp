import React from "react";

export default function ForecastCard({ day, unit }) {
    if (!day) return null;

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

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const options = { weekday: "short", month: "short", day: "numeric" };
        return date.toLocaleDateString("en-US", options);
    };

    const temp = convertTemp(day.main.temp);
    const tempMin = convertTemp(day.main.temp_min);
    const tempMax = convertTemp(day.main.temp_max);
    const icon = getWeatherIcon(day.weather[0].main);

    return (
        <div className="glass p-6 rounded-2xl hover:scale-105 hover:glow transition-all duration-300">
            <div className="text-center">
                <p className="text-white/70 text-sm mb-3 font-medium">
                    {formatDate(day.dt_txt)}
                </p>

                <div className="text-5xl mb-4">{icon}</div>

                <div className="mb-3">
                    <p className="text-3xl font-bold mb-1">
                        {temp}°{unit}
                    </p>
                    <p className="text-white/60 text-sm">
                        {tempMin}° / {tempMax}°
                    </p>
                </div>

                <p className="text-white/70 text-sm capitalize">
                    {day.weather[0].description}
                </p>

                <div className="mt-4 pt-4 border-t border-white/10 flex justify-around text-xs">
                    <div>
                        <p className="text-white/50 mb-1">Humidity</p>
                        <p className="font-semibold">{day.main.humidity}%</p>
                    </div>
                    <div>
                        <p className="text-white/50 mb-1">Wind</p>
                        <p className="font-semibold">{day.wind.speed} m/s</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
