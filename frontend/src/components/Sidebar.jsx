import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaSearch, FaBook, FaPlusSquare, FaHeart } from 'react-icons/fa'

export default function Sidebar() {
    return (
        <div className="w-64 bg-black text-gray-300 flex flex-col gap-2 p-6 h-full">
            <div className="mb-6 px-2">
                <h1 className="text-white text-2xl font-bold flex items-center gap-2">
                    <span>Spotify Clone</span>
                </h1>
            </div>

            <nav className="flex flex-col gap-4">
                <Link to="/" className="flex items-center gap-4 hover:text-white transition-colors font-medium">
                    <FaHome size={24} />
                    <span>Home</span>
                </Link>
                <Link to="/search" className="flex items-center gap-4 hover:text-white transition-colors font-medium">
                    <FaSearch size={24} />
                    <span>Search</span>
                </Link>
                <Link to="/browse" className="flex items-center gap-4 hover:text-white transition-colors font-medium">
                    <FaBook size={24} />
                    <span>Your Library</span>
                </Link>
            </nav>

            <div className="mt-8 flex flex-col gap-4">
                <button className="flex items-center gap-4 hover:text-white transition-colors font-medium">
                    <div className="bg-gray-300 p-1 rounded-sm text-black"><FaPlusSquare size={16} /></div>
                    <span>Create Playlist</span>
                </button>
                <button className="flex items-center gap-4 hover:text-white transition-colors font-medium">
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-300 p-1 rounded-sm text-white"><FaHeart size={16} /></div>
                    <span>Liked Songs</span>
                </button>
            </div>

            <div className="border-t border-gray-800 mt-4 pt-4 flex-1 overflow-y-auto">
                <ul className="flex flex-col gap-2 text-sm">
                    <li className="hover:text-white cursor-pointer">My Playlist #1</li>
                    <li className="hover:text-white cursor-pointer">Chill Vibes</li>
                    <li className="hover:text-white cursor-pointer">Top Hits 2024</li>
                    <li className="hover:text-white cursor-pointer">Coding Focus</li>
                </ul>
            </div>
        </div>
    )
}
