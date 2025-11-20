import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

type Props = {
  pageCount: number
  currentPage: number
  onChange: (page: number) => void
}

export function Pagination({ pageCount, currentPage, onChange }: Props) {
  const goTo = (page: number) => {
    if (page < 1 || page > pageCount) return
    onChange(page)
  }

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
      <button
        onClick={() => goTo(currentPage - 1)}
        className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-40"
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>
      {Array.from({ length: pageCount }, (_, idx) => {
        const page = idx + 1
        const isActive = page === currentPage
        return (
          <button
            key={page}
            onClick={() => goTo(page)}
            className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
              isActive ? 'bg-amber-400 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            {page}
          </button>
        )
      })}
      <button
        onClick={() => goTo(currentPage + 1)}
        className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-40"
        disabled={currentPage === pageCount}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </div>
  )
}

