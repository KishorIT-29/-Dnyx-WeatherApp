import React from "react";

export default function SearchBar({ city, setCity, onSearch, onToggleUnit, unit }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <div className="glass p-6 rounded-2xl">
            <form onSubmit={handleSubmit} className="flex gap-4 items-center flex-wrap">
                <div className="flex-1 min-w-[200px]">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter city name..."
                        className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all placeholder-white/40"
                    />
                </div>

                <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
                >
                    🔍 Search
                </button>

                <button
                    type="button"
                    onClick={onToggleUnit}
                    className="px-5 py-3 glass rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 border border-white/20"
                >
                    °{unit}
                </button>
            </form>
        </div>
    );
}
