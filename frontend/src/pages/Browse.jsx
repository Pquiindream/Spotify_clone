import React from 'react'

export default function Browse() {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Your Library</h2>
            <div className="flex gap-2 mb-6">
                <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">Playlists</button>
                <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">Artists</button>
                <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">Albums</button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className="bg-gray-900/40 p-4 rounded-lg hover:bg-gray-900 transition-colors cursor-pointer group">
                        <div className="aspect-square bg-gray-800 rounded-md mb-4 shadow-lg"></div>
                        <h4 className="font-bold truncate">My Playlist #{i}</h4>
                        <p className="text-sm text-gray-400 mt-1">By User</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
