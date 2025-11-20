import type { ServiceStatus } from '../types'

type Props = {
  status: ServiceStatus
}

const statusMap: Record<ServiceStatus, { bg: string; dot: string; border: string }> = {
  'In Stock': { bg: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', border: 'border-emerald-100' },
  'Low Stock': { bg: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500', border: 'border-amber-100' },
  'Out of Stock': { bg: 'bg-rose-50 text-rose-600', dot: 'bg-rose-500', border: 'border-rose-100' },
}

export function StatusBadge({ status }: Props) {
  const styles = statusMap[status]

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-wide ${styles.bg} ${styles.border}`}>
      <span className={`h-2 w-2 rounded-full ${styles.dot}`} aria-hidden />
      {status}
    </span>
  )
}

