import React from 'react'
import { motion } from 'framer-motion'

export default function FallingSign({ children, index, onClick, selected }: any) {
    // Variant for the drop + bounce effect
    const drop = {
        hidden: { y: -200, rotate: -10, opacity: 0 },
        visible: (i: number) => ({ y: 0, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 160, damping: 12, delay: i * 0.12 } }),
    }

    return (
        <motion.div
            custom={index}
            initial="hidden"
            animate="visible"
            variants={drop}
            onClick={onClick}
            className={`p-2 cursor-pointer ${selected ? 'scale-105' : ''}`}
        >
            {children}
        </motion.div>
    )
}