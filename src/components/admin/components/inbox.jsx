import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const categories = ['All',"Archived", 'Unread', 'Delete']

function formatDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

export default function Inbox() {
  const [active, setActive] = useState('All')
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const events = new EventSource(`${API_URL}/api/inquiries/events`)
    events.addEventListener('inquiry', (event) => {
      const inquiry = JSON.parse(event.data)
      setInquiries((current) => [inquiry, ...current.filter((item) => String(item.id) !== String(inquiry.id))]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()))
      setError('')
    })
    async function loadInquiries() {
      try {
        const response = await fetch(`${API_URL}/api/inquiries`, { signal: controller.signal })
        const result = await response.json()
        if (!response.ok) throw new Error(result.error || 'Could not load messages.')
        setInquiries((current) => {
          const merged = new Map((result.inquiries || []).map((item) => [String(item.id), item]))
          for (const item of current) merged.set(String(item.id), item)
          return [...merged.values()].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        })
        setError('')
      } catch (loadError) {
        if (loadError.name !== 'AbortError') setError(loadError.message || 'Could not connect to the server.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadInquiries()
    return () => {
      controller.abort()
      events.close()
    }
  }, [])

  return (
    <div className="w-full bg-[#ffffff]/50 h-full border border-[#000000]/20 rounded-xl flex flex-col overflow-hidden">
      <header className="w-full justify-between min-h-27 p-3 border-b border-[#000000]/20 flex shrink-0">
        <div className="flex flex-col gap-8">
          <span className="text-[13px] font-[Inter] text-[#000000]/60">lumen &gt; admin &gt; inbox</span>
          <ul className="flex gap-2 items-center">
            <span className="mr-2 font-[Inter] text-[13px]">{inquiries.length} messages</span>
            {categories.map((category) => (
              <button type="button" onClick={() => setActive(category)} key={category} className={`pl-4 pr-4 pt-0.5 pb-0.5 font-[Inter] text-[13px] rounded-md transition-all duration-200 cursor-pointer ${active === category ? 'bg-white/50 ring-1 ring-black/5' : 'hover:bg-white/20'}`}>
                {category}
              </button>
            ))}
          </ul>
        </div>
      </header>

      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {loading && <p className="p-5 font-[Inter] text-[13px] text-black/60">Loading messages…</p>}
        {!loading && error && <p role="alert" className="p-5 font-[Inter] text-[13px] text-red-600">{error}</p>}
        {!loading && !error && inquiries.length === 0 && <p className="p-5 font-[Inter] text-[13px] text-black/60">No messages yet.</p>}
        {!loading && !error && inquiries.map((inquiry) => (
          <article key={inquiry.id} className="w-full border-b border-[#000000]/20 px-5 py-4 flex gap-3 items-start">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-[Inter] font-medium text-[13px]">{inquiry.name}</h3>
                <a className="font-[Inter] text-[13px] text-[#000000]/60 hover:underline" href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
              </div>
              <p className="font-[Inter] text-[13px] text-[#000000]/80 mt-2 whitespace-pre-wrap">{inquiry.message}</p>
            </div>
            <time dateTime={inquiry.created_at} className="font-[Inter] text-[12px] text-end text-[#000000]/60 shrink-0">{formatDate(inquiry.created_at)}</time>
          </article>
        ))}
      </div>
    </div>
  )
}
