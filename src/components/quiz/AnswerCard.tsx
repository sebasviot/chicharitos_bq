import React from 'react'

export default function AnswerCard({ label, text, onClick, selected }: any) {
    return (
        <div onClick={onClick} className={`cursor-pointer p-4 rounded-2xl border-2 border-transparent ${selected ? 'bg-yellow-400' : 'bg-yellow-200'}`}>
            <div className="flex items-start gap-4">
                <div className="font-display text-lg w-10 h-10 flex items-center justify-center rounded bg-black text-white">{label}</div>
                <div className="text-left">{text}</div>
            </div>
        </div>
    )
}