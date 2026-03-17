'use client'
import { useEffect } from 'react'
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="min-h-screen bg-[#f7f3ef] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-[#4a3728] font-bold text-lg mb-2">Something went wrong</p>
        <p className="text-[#6b5847] text-sm mb-6">{error.message}</p>
        <button onClick={reset} className="px-5 py-2.5 bg-[#4a3728] text-[#e0d8cf] text-sm font-bold rounded-xl hover:bg-[#3a2a1e] transition-colors">
          Try again
        </button>
      </div>
    </div>
  )
}
