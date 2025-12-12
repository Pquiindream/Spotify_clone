import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import PlayerBar from './components/PlayerBar'
import Home from './pages/Home'
import Search from './pages/Search'
import Browse from './pages/Browse'
import Playlist from './pages/Playlist'
import Section from './pages/Section'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/playlist/:id" element={<Playlist />} />
            <Route path="/section/:type" element={<Section />} />
          </Routes>
        </main>
      </div>
      <PlayerBar />
    </div>
  )
}
