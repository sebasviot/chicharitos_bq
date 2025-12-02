import React from 'react'

export default function QuizLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex justify-center">
            <div className="w-full max-w-5xl">
                {children}
            </div>
        </div>
    )
}