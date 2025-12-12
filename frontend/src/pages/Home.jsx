import React from 'react'

import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate()
    const sections = [
        { title: "Recently Played", items: [1, 2, 3, 4, 5] },
        { title: "Made For You", items: [1, 2, 3, 4, 5] },
        { title: "Your Top Mixes", items: [1, 2, 3, 4, 5] }
    ]

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-6">Good evening</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-white/10 hover:bg-white/20 transition-colors rounded flex items-center gap-4 overflow-hidden cursor-pointer group">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-700 to-blue-700 shadow-lg"></div>
                        <span className="font-bold">Liked Songs</span>
                    </div>
                ))}
            </div>

            {sections.map((section, idx) => (
                <div key={idx}>
                    <div className="flex justify-between items-end mb-4">
                        <h3 className="text-2xl font-bold hover:underline cursor-pointer" onClick={() => navigate(`/section/${section.title}`)}>{section.title}</h3>
                        <span className="text-xs font-bold text-gray-400 hover:underline cursor-pointer uppercase tracking-wider" onClick={() => navigate(`/section/${section.title}`)}>Show all</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {section.items.map(item => (
                            <div key={item} className="bg-gray-900/40 p-4 rounded-lg hover:bg-gray-900 transition-colors cursor-pointer group">
                                <div className="aspect-square bg-gray-800 rounded-md mb-4 shadow-lg relative">
                                    <div className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                                        <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                    </div>
                                </div>
                                <h4 className="font-bold truncate">Daily Mix {item}</h4>
                                <p className="text-sm text-gray-400 line-clamp-2 mt-1">Artist A, Artist B, Artist C and more</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
