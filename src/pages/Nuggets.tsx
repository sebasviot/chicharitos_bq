import React, { useState } from 'react'
import QuizLayout from '../components/layout/QuizLayout'
import BoardNuggets from '../components/quiz/BoardNuggets'

const SAMPLE_QUESTIONS = [
    {
        id: 1,
        question: "Lequel de ces clubs de football n’existe pas ?",
        answers: [
            "L’ASC Jeanne d’Arc de Dakar, au Sénégal. Aussi appelé ‘La Vieille Dame’.",
            "Le Batman Petrolspor, qui évolue en 3ème division Turque.",
            "Le SC Foune, Club Canadien qui évolue en MLS, l’équivalent de la L1.",
            "L’Atlético Lanus, club Argentin bien connu puisque Diego Maradona y est né."
        ],
        correct: 1
    }
]

export default function Nuggets() {
    const [index] = useState(0)
    const q = SAMPLE_QUESTIONS[index]

    return (
        <QuizLayout>
            <div className="max-w-4xl mx-auto">
                <BoardNuggets question={q} />
            </div>
        </QuizLayout>
    )
}