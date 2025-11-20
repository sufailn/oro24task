import { FiGrid, FiLayers, FiTag, FiHelpCircle, FiLogOut } from 'react-icons/fi'

const navItems = [
  { label: 'Service Master', icon: FiLayers },
  { label: 'Services', icon: FiGrid, active: true },
  { label: 'Pricing', icon: FiTag },
  { label: 'FAQ Master', icon: FiHelpCircle },
]

export function Sidebar() {
  return (
    <aside className="flex w-64 flex-col justify-between rounded-3xl bg-slate-900 p-7 text-white shadow-lg">
      <div>
        <div className="mb-12 flex items-center gap-3 text-3xl font-semibold tracking-wide">
          <span className="rounded-2xl border border-white/20 px-3 py-1 text-sm font-bold text-amber-300">ORO</span>
          ORO Admin
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  item.active ? 'bg-white text-slate-900 shadow' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full ${item.active ? 'bg-amber-400' : 'bg-white/30'}`}
                  />
                  <Icon className="text-base" />
                  {item.label}
                </span>
                {item.active && <span className="text-xs font-bold uppercase text-slate-500">Active</span>}
              </button>
            )
          })}
        </nav>
      </div>
      <div className="mt-12 rounded-2xl bg-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-lg font-semibold">
            AU
          </div>
          <div>
            <p className="text-sm font-semibold">Admin User</p>
            <p className="text-xs text-slate-300">Administrator</p>
          </div>
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-500/20 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-500/30">
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  )
}

