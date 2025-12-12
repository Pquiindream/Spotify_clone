import React from 'react'
import { useParams } from 'react-router-dom'

export default function Section() {
    const { type } = useParams()
    // In a real app, you would fetch data based on the 'type'
    const items = Array.from({ length: 20 }, (_, i) => i + 1)

    return (
        <div>
            <div className="mb-6">
                <span className="text-xs font-bold uppercase text-gray-400 tracking-wider">Section</span>
                <h2 className="text-3xl font-bold mt-2">{type}</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {items.map(item => (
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
    )
}
