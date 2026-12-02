"use client"

import { useEffect } from 'react'

export default function DashboardError(
    { error, unstable_retry }:{ 
        error: Error & { digest?: string}
        unstable_retry: () => void
    }) {
    useEffect(() => {
        console.error(error)
    }, [error])
    return (
        <main className="max-w-7xl mx-auto p-8">
            <h2 className="text-xl font-bold mb-2">Algo salio mal</h2>
            <p className="text-sm opacity-75 mb-4">
                No pudimos cargar la informacion. Intenta de nuevo
            </p>
            <button 
                onClick={() => unstable_retry() }
                className="bg-sky-300 text-black px-4 py-2 rounded hover:bg-sky-400 transition"
                >
                Reintentar
            </button>
        </main>
    )
}