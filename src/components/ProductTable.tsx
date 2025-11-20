import { FiCalendar } from 'react-icons/fi'
import type { ServiceItem } from '../types'
import { StatusBadge } from './StatusBadge'

type SortKey = 'service' | 'name' | 'category' | 'createdAt' | 'status'

type Props = {
  products: ServiceItem[]
  loading?: boolean
  error?: string | null
  sortKey: SortKey
  onSort: (key: SortKey) => void
}

export function ProductTable({ products, loading = false, error, sortKey, onSort }: Props) {
  const showEmpty = !loading && !error && products.length === 0

  return (
    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      <div className="grid grid-cols-[10px_1.5fr_2fr_1.2fr_1.2fr_1fr] items-center gap-4 border-b border-slate-100 px-8 py-5 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        <span />
        {[
          { label: 'Service Master', key: 'service' as SortKey },
          { label: 'Service Name', key: 'name' as SortKey },
          { label: 'Category', key: 'category' as SortKey },
          { label: 'Created Date', key: 'createdAt' as SortKey },
          { label: 'Status', key: 'status' as SortKey },
        ].map(({ label, key }) => {
          const active = sortKey === key
          return (
            <button
              key={label}
              onClick={() => onSort(key)}
              className={`text-left text-sm tracking-wide transition ${
                active ? 'text-slate-900' : 'text-slate-400'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>
      <ul>
        {loading &&
          Array.from({ length: 5 }).map((_, idx) => (
            <li
              key={`skeleton-${idx}`}
              className="grid grid-cols-[10px_1.5fr_2fr_1.2fr_1.2fr_1fr] items-center gap-4 px-8 py-5 text-sm text-slate-700"
            >
              <span className="h-10 rounded-full bg-slate-100" />
              <div className="space-y-2">
                <div className="h-3 w-24 rounded-full bg-slate-100" />
                <div className="h-3 w-16 rounded-full bg-slate-100" />
              </div>
              <div className="h-3 w-40 rounded-full bg-slate-100" />
              <div className="h-3 w-24 rounded-full bg-slate-100" />
              <div className="h-3 w-32 rounded-full bg-slate-100" />
              <div className="flex justify-end gap-3">
                <div className="h-8 w-28 rounded-full bg-slate-100" />
                <div className="h-8 w-16 rounded-full bg-slate-100" />
              </div>
            </li>
          ))}

        {!loading &&
          products.map((product) => (
            <li
              key={product.id}
              className="grid grid-cols-[10px_1.5fr_2fr_1.2fr_1.2fr_1fr] items-center gap-4 px-8 py-5 text-sm text-slate-700 hover:bg-slate-50"
            >
              <span
                className="h-10 rounded-full"
                style={{ backgroundColor: product.accentColor }}
                aria-hidden
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{product.service}</p>
                <p className="text-[13px] text-slate-400">{product.sku}</p>
              </div>
              <p className="text-base font-medium text-slate-900">{product.name}</p>
              <p className="text-slate-600">{product.category}</p>
              <p className="flex items-center gap-2 text-slate-500">
                <FiCalendar className="text-lg text-slate-400" />
                {product.createdAt}
              </p>
              <div className="flex items-center justify-end gap-4">
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Price</p>
                  <p className="text-base font-semibold text-slate-900">${product.price.toFixed(2)}</p>
                </div>
                <StatusBadge status={product.status} />
                <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow">
                  Edit
                </button>
              </div>
            </li>
          ))}

        {showEmpty && <li className="px-8 py-10 text-center text-slate-400">No services available for this category.</li>}

        {error && !loading && (
          <li className="px-8 py-10 text-center text-rose-500">
            {error}
          </li>
        )}
      </ul>
    </div>
  )
}

