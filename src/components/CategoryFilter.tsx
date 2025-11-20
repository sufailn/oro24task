import { useState } from 'react'

type Props = {
  categories: string[]
  selected: string
  counts: Record<string, number>
  total: number
  onSelect: (category: string) => void
}

const VISIBLE_COUNT = 4

export function CategoryFilter({ categories, selected, counts, total, onSelect }: Props) {
  const [showAll, setShowAll] = useState(false)
  const allCategories = ['All', ...categories]
  const visibleCategories = showAll ? allCategories : allCategories.slice(0, VISIBLE_COUNT + 1)
  const remainingCount = allCategories.length - visibleCategories.length

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Categories</p>
        {(remainingCount > 0 || showAll) && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600"
          >
            {showAll ? 'See Less' : 'See All'}
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {visibleCategories.map((category) => {
          const isActive = selected === category
          const count = category === 'All' ? total : counts[category] ?? 0

          return (
            <button
              key={category}
              onClick={() => onSelect(category)}
              className={`flex items-center gap-3 rounded-full border px-5 py-2 text-sm font-semibold transition ${
                isActive ? 'border-slate-900 bg-slate-900 text-white shadow' : 'border-slate-200 text-slate-600 hover:border-slate-400'
              }`}
            >
              {category}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? 'bg-white/20' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

