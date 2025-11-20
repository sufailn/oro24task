import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { Sidebar } from './components/Sidebar'
import { CategoryFilter } from './components/CategoryFilter'
import { Pagination } from './components/Pagination'
import { ProductTable } from './components/ProductTable'
import type { ApiProduct, ServiceItem, ServiceStatus } from './types'

const ITEMS_PER_PAGE = 10
const API_URL = 'https://dummyjson.com/products?limit=50&skip=0'
const accentPalette = ['#8fd14f', '#5dd1ff', '#b69bff', '#70d4c2', '#ffb347', '#7ea5ff', '#ff87a1', '#60c7eb', '#f0c987', '#f5a97a']
const colorAssignments = new Map<string, string>()
const statusOptions: Array<{ label: string; value: ServiceStatus | 'All' }> = [
  { label: 'All Statuses', value: 'All' },
  { label: 'In Stock', value: 'In Stock' },
  { label: 'Low Stock', value: 'Low Stock' },
  { label: 'Out of Stock', value: 'Out of Stock' },
]

const formatDate = (value?: string) => {
  const date = value ? new Date(value) : new Date()
  return {
    formatted: new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date),
    iso: date.toISOString().slice(0, 10),
  }
}

const assignAccentColor = (category: string) => {
  if (!colorAssignments.has(category)) {
    const color = accentPalette[colorAssignments.size % accentPalette.length]
    colorAssignments.set(category, color)
  }
  return colorAssignments.get(category)!
}

const normalizeStatus = (status: string | undefined): ServiceStatus => {
  const lowered = status?.toLowerCase() ?? ''
  if (lowered.includes('low')) return 'Low Stock'
  if (lowered.includes('out')) return 'Out of Stock'
  return 'In Stock'
}

const mapProductToService = (product: ApiProduct): ServiceItem => {
  const date = formatDate(product.meta?.createdAt)
  return {
    id: product.id,
    sku: product.sku,
    service: product.category.toUpperCase(),
    name: product.title,
    category: product.brand || product.category,
    createdAt: date.formatted,
    createdAtIso: date.iso,
    status: normalizeStatus(product.availabilityStatus),
    accentColor: assignAccentColor(product.category),
    price: product.price,
  }
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const [sortKey, setSortKey] = useState<'service' | 'name' | 'category' | 'createdAt' | 'status'>('service')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [services, setServices] = useState<ServiceItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dateFilter, setDateFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | ServiceStatus>('All')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchServices() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(API_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error('Failed to fetch services. Please try again later.')
        }
        const data = await response.json()
        const normalized = (data.products as ApiProduct[]).map(mapProductToService)
        setServices(normalized)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setError((err as Error).message || 'Something went wrong while loading services.')
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
    return () => controller.abort()
  }, [])

  const { categories, categoryCounts } = useMemo(() => {
    const counts = services.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + 1
      return acc
    }, {})
    const unique = Object.keys(counts).sort()
    return { categories: unique, categoryCounts: counts }
  }, [services])

  const filteredProducts = useMemo(() => {
    let result = selectedCategory === 'All'
      ? services
      : services.filter((item) => item.category === selectedCategory)

    if (dateFilter) {
      result = result.filter((item) => item.createdAtIso === dateFilter)
    }

    if (statusFilter !== 'All') {
      result = result.filter((item) => item.status === statusFilter)
    }

    return result
  }, [selectedCategory, services, dateFilter, statusFilter])

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts]
    list.sort((a, b) => {
      let valueA: string | number = ''
      let valueB: string | number = ''

      switch (sortKey) {
        case 'service':
          valueA = a.service
          valueB = b.service
          break
        case 'name':
          valueA = a.name
          valueB = b.name
          break
        case 'category':
          valueA = a.category
          valueB = b.category
          break
        case 'createdAt':
          valueA = new Date(a.createdAt).getTime()
          valueB = new Date(b.createdAt).getTime()
          break
        case 'status':
          const order: Record<ServiceStatus, number> = { 'In Stock': 1, 'Low Stock': 2, 'Out of Stock': 3 }
          valueA = order[a.status]
          valueB = order[b.status]
          break
      }

      if (typeof valueA === 'string' && typeof valueB === 'string') {
        const comparison = valueA.localeCompare(valueB, undefined, { sensitivity: 'base' })
        return sortDirection === 'asc' ? comparison : -comparison
      }

      const numericComparison = Number(valueA) - Number(valueB)
      return sortDirection === 'asc' ? numericComparison : -numericComparison
    })
    return list
  }, [filteredProducts, sortKey, sortDirection])

  const rawPageCount = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE)
  const safePageCount = rawPageCount || 1
  const effectivePage = Math.min(currentPage, safePageCount)

  useEffect(() => {
    if (currentPage > safePageCount) {
      setCurrentPage(safePageCount)
    }
  }, [safePageCount, currentPage])

  const pageItems = sortedProducts.slice((effectivePage - 1) * ITEMS_PER_PAGE, effectivePage * ITEMS_PER_PAGE)

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSortChange = (key: typeof sortKey) => {
    if (key === sortKey) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const handleCategorySelectDropdown = (event: ChangeEvent<HTMLSelectElement>) => {
    handleCategorySelect(event.target.value)
  }

  const handleStatusFilterChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(event.target.value as 'All' | ServiceStatus)
    setCurrentPage(1)
  }

  const handleDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDateFilter(event.target.value)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-[#f3efe7] px-6 py-8 text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl gap-6">
        <Sidebar />
        <main className="flex-1 rounded-3xl bg-white p-8 shadow-lg">
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-100 bg-gradient-to-r from-white to-amber-50/60 px-6 py-6 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-600">Product Catalog</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">Inventory & Services</h1>
              <p className="text-sm text-slate-500">Manage all offerings, categories, and availability</p>
            </div>
            <button className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-900 shadow-lg shadow-amber-200/60">
              Add New Services
            </button>
          </header>

          <section className="mt-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <CategoryFilter
                categories={categories}
                counts={categoryCounts}
                total={services.length}
                selected={selectedCategory}
                onSelect={handleCategorySelect}
              />
              <div className="ml-auto flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
                  <label htmlFor="category-select" className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Category
                  </label>
                  <select
                    id="category-select"
                    value={selectedCategory}
                    onChange={handleCategorySelectDropdown}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 focus:border-amber-400 focus:outline-none"
                  >
                    <option value="All">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
                  <label htmlFor="status-select" className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Status
                  </label>
                  <select
                    id="status-select"
                    value={statusFilter}
                    onChange={handleStatusFilterChange}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 focus:border-amber-400 focus:outline-none"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
                  <label htmlFor="date-filter" className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Created Date
                  </label>
                  <input
                    id="date-filter"
                    type="date"
                    value={dateFilter}
                    onChange={handleDateChange}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 focus:border-amber-400 focus:outline-none"
                  />
                  {dateFilter && (
                    <button
                      onClick={() => {
                        setDateFilter('')
                        setCurrentPage(1)
                      }}
                      className="rounded-xl border border-transparent bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-200"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <ProductTable
              products={pageItems}
              loading={loading}
              error={error}
              sortKey={sortKey}
              onSort={handleSortChange}
            />
            {rawPageCount > 1 && (
              <div className="flex justify-center">
                <Pagination pageCount={rawPageCount} currentPage={effectivePage} onChange={setCurrentPage} />
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
