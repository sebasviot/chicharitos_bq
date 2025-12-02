import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import AnswerCard from './AnswerCard'
import FallingSign from './FallingSign'

export default function BoardNuggets({ question }: any) {
    const [selected, setSelected] = useState<number | null>(null)
    const [revealed, setRevealed] = useState(false)

    const handleSelect = (i: number) => {
        setSelected(i)
        setTimeout(() => setRevealed(true), 600)
    }

    return (
        <Card className="p-6">
            <CardContent>
                <h2 className="text-xl font-display text-center mb-6">Épreuve Nuggets 🍗</h2>
                <p className="text-center mb-6">{question.question}</p>

                <div className="grid grid-cols-1 gap-4">
                    {question.answers.map((a: string, i: number) => (
                        <FallingSign key={i} index={i} onClick={() => handleSelect(i)} selected={selected === i}>
                            <AnswerCard label={String.fromCharCode(65 + i)} text={a} selected={selected === i} />
                        </FallingSign>
                    ))}
                </div>

                {revealed && (
                    <div className="mt-6 text-center">
                        {selected === question.correct ? (
                            <div className="text-green-800 font-bold">Bonne réponse !</div>
                        ) : (
                            <div className="text-red-800 font-bold">Mauvaise réponse. La bonne réponse était: {String.fromCharCode(65 + question.correct)}</div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}