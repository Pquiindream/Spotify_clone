import React from 'react'
import { useParams } from 'react-router-dom'
import { FaPlay, FaHeart, FaEllipsisH, FaClock } from 'react-icons/fa'
import TrackList from '../components/TrackList'

export default function Playlist() {
    const { id } = useParams()

    return (
        <div>
            <div className="flex items-end gap-6 mb-8">
                <div className="w-52 h-52 bg-gradient-to-br from-indigo-700 to-purple-800 shadow-2xl shadow-black/50"></div>
                <div>
                    <span className="uppercase text-xs font-bold">Playlist</span>
                    <h1 className="text-7xl font-black mt-2 mb-6">My Playlist #{id}</h1>
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                        <span className="text-white font-bold">User</span>
                        <span>•</span>
                        <span>50 songs, 3 hr 15 min</span>
                    </div>
                </div>
            </div>

            <div className="bg-black/20 -mx-6 px-6 py-6 min-h-screen">
                <div className="flex items-center gap-8 mb-8">
                    <button className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-lg">
                        <FaPlay size={24} className="ml-1" />
                    </button>
                    <button className="text-gray-400 hover:text-white"><FaHeart size={32} /></button>
                    <button className="text-gray-400 hover:text-white"><FaEllipsisH size={24} /></button>
                </div>

                <TrackList tracks={[1, 2, 3, 4, 5]} />
            </div>
        </div>
    )
}
