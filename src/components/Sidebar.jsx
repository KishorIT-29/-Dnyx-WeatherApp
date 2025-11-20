import React from "react";

export default function Sidebar({ onCitySelect }) {
    const cities = [
        { name: "New York", icon: "🗽" },
        { name: "London", icon: "🏰" },
        { name: "Tokyo", icon: "🗼" },
        { name: "Paris", icon: "🗼" },
        { name: "Dubai", icon: "🏙️" },
        { name: "Sydney", icon: "🌊" },
        { name: "Mumbai", icon: "🌆" },
        { name: "Singapore", icon: "🦁" }
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 glass p-6 flex flex-col gap-6 z-10">
            <div className="mb-4">
                <h2 className="text-2xl font-bold mb-1">🌤️ Cities</h2>
                <p className="text-white/60 text-sm">Quick access</p>
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto">
                {cities.map((city) => (
                    <button
                        key={city.name}
                        onClick={() => onCitySelect(city.name)}
                        className="glass px-4 py-3 rounded-xl text-left hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:glow group"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl group-hover:scale-110 transition-transform">
                                {city.icon}
                            </span>
                            <span className="font-medium">{city.name}</span>
                        </div>
                    </button>
                ))}
            </div>

            <div className="mt-auto pt-6 border-t border-white/10">
                <p className="text-white/40 text-xs text-center">
                    Powered by OpenWeatherMap
                </p>
            </div>
        </aside>
    );
}
