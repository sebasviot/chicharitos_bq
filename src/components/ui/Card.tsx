import React from 'react'

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`bg-paper-cream rounded-2xl p-6 ${className} card-shadow paper`}>
            {children}
        </div>
    )
}

export function CardContent({ children }: { children: React.ReactNode }) {
    return <div>{children}</div>
}