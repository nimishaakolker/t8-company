import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f7f3ef] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-7xl font-black text-[#e0d8cf] mb-4">404</p>
        <p className="text-[#4a3728] font-bold mb-2">Page not found</p>
        <Link href="/" className="text-[#6b5847] hover:text-[#4a3728] text-sm transition-colors">← Back to Throne8</Link>
      </div>
    </div>
  )
}
