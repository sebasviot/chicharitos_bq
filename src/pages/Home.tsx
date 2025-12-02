import React from 'react'
import QuizLayout from '../components/layout/QuizLayout'

export default function Home() {
    return (
        <QuizLayout>
            <div className="max-w-3xl mx-auto bg-paper-cream rounded-2xl p-8 card-shadow">
                <h2 className="text-2xl font-display mb-4">Bienvenue au Burger Quiz</h2>
                <p className="mb-4">Choisis une épreuve dans le menu. Cette mini-app contient une version moderne et fidèle de l'épreuve "Nuggets".</p>
                <div className="flex gap-4">
                    <a href="/nuggets" className="px-4 py-2 bg-burger-black text-white rounded">Jouer Nuggets</a>
                </div>
            </div>
        </QuizLayout>
    )
}