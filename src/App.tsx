import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Nuggets from './pages/Nuggets'

export default function App() {
    return (
        <div className="min-h-screen">
            <header className="w-full p-4 flex items-center justify-between">
                <h1 className="text-3xl font-display ml-4">Burger Quiz — Mini App</h1>
                <nav className="mr-4">
                    <Link to="/" className="px-3 py-1 rounded bg-white/20 mr-2">Accueil</Link>
                    <Link to="/nuggets" className="px-3 py-1 rounded bg-white/20">Épreuve Nuggets</Link>
                </nav>
            </header>

            <main className="p-6">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/nuggets" element={<Nuggets />} />
                </Routes>
            </main>
        </div>
    )
}