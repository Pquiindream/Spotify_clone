import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'

export default function Search() {
    const [query, setQuery] = useState('')

    const categories = [
        { name: "Podcasts", color: "bg-red-600" },
        { name: "Live Events", color: "bg-purple-600" },
        { name: "Made For You", color: "bg-blue-800" },
        { name: "New Releases", color: "bg-pink-600" },
        { name: "Pop", color: "bg-green-600" },
        { name: "Hip-Hop", color: "bg-orange-600" },
        { name: "Rock", color: "bg-red-800" },
        { name: "Mood", color: "bg-purple-800" },
    ]

    return (
        <div>
            <div className="mb-8">
                <div className="relative max-w-md">
                    <span className="absolute left-4 top-3 text-gray-900"><FaSearch size={20} /></span>
                    <input
                        type="text"
                        placeholder="What do you want to listen to?"
                        className="w-full rounded-full py-3 pl-12 pr-4 text-black focus:outline-none focus:ring-2 focus:ring-white"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6">Browse all</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((cat, idx) => (
                    <div key={idx} className={`${cat.color} h-48 rounded-lg p-4 overflow-hidden relative cursor-pointer hover:scale-[1.02] transition-transform`}>
                        <h3 className="text-2xl font-bold">{cat.name}</h3>
                        <div className="absolute -bottom-2 -right-4 w-24 h-24 bg-black/20 rotate-[25deg] shadow-lg"></div>
                    </div>
                ))}
            </div>
        </div>
    )
}
