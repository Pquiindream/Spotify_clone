import React from 'react'
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaRandom, FaRedo } from 'react-icons/fa'

export default function PlayerBar() {
    return (
        <div className="h-24 bg-gray-900 border-t border-gray-800 text-white flex items-center px-4 justify-between z-50">
            <div className="flex items-center gap-4 w-1/3">
                <div className="w-14 h-14 bg-gray-700 rounded shadow-lg flex items-center justify-center text-gray-400">
                    <span>Img</span>
                </div>
                <div>
                    <div className="text-sm font-medium hover:underline cursor-pointer">Track Title</div>
                    <div className="text-xs text-gray-400 hover:underline cursor-pointer">Artist Name</div>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center max-w-xl">
                <div className="flex items-center gap-6 mb-2">
                    <button className="text-gray-400 hover:text-white"><FaRandom size={14} /></button>
                    <button className="text-gray-400 hover:text-white"><FaStepBackward size={18} /></button>
                    <button className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform"><FaPlay size={16} /></button>
                    <button className="text-gray-400 hover:text-white"><FaStepForward size={18} /></button>
                    <button className="text-gray-400 hover:text-white"><FaRedo size={14} /></button>
                </div>
                <div className="w-full flex items-center gap-2 text-xs text-gray-400">
                    <span>0:00</span>
                    <div className="h-1 bg-gray-600 rounded-full flex-1 group cursor-pointer">
                        <div className="h-full w-1/3 bg-white rounded-full group-hover:bg-green-500"></div>
                    </div>
                    <span>3:45</span>
                </div>
            </div>

            <div className="w-1/3 flex justify-end">
                <div className="text-xs text-gray-400">Volume Control</div>
            </div>
        </div>
    )
}
