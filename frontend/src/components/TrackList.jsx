import React from 'react'
import { FaClock, FaPlay } from 'react-icons/fa'

export default function TrackList({ tracks = [] }) {
    return (
        <div className="flex flex-col">
            <div className="grid grid-cols-[16px_4fr_3fr_2fr_minmax(120px,1fr)] gap-4 text-gray-400 border-b border-gray-800 pb-2 mb-4 px-4 text-sm uppercase font-medium">
                <span>#</span>
                <span>Title</span>
                <span>Album</span>
                <span>Date Added</span>
                <span className="justify-self-end"><FaClock /></span>
            </div>

            {tracks.map((track, i) => (
                <div key={i} className="grid grid-cols-[16px_4fr_3fr_2fr_minmax(120px,1fr)] gap-4 text-gray-400 hover:bg-white/10 rounded-md px-4 py-2 items-center group cursor-pointer">
                    <span className="group-hover:text-white">{i + 1}</span>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-700 flex items-center justify-center text-xs">Img</div>
                        <div>
                            <div className="text-white font-medium">Track Title {i + 1}</div>
                            <div className="text-sm">Artist Name</div>
                        </div>
                    </div>
                    <span className="group-hover:text-white">Album Name</span>
                    <span>2 days ago</span>
                    <span className="justify-self-end">3:45</span>
                </div>
            ))}
        </div>
    )
}
