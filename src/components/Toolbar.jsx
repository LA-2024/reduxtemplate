import { useDispatch, useSelector } from 'react-redux'
import { Search, UserPlus } from 'lucide-react'
import { setSearch, setRoleFilter, setStatusFilter, openCreateModal } from '../features/users/uiSlice'

const ROLES = ['', 'Admin', 'Editor', 'Viewer']
const STATUSES = ['', 'Active', 'Inactive']

export default function Toolbar() {
  const dispatch = useDispatch()
  const { search, roleFilter, statusFilter } = useSelector((s) => s.ui)

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => dispatch(setRoleFilter(e.target.value))}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          {ROLES.map((r) => <option key={r} value={r}>{r || 'All Roles'}</option>)}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => dispatch(setStatusFilter(e.target.value))}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          {STATUSES.map((s) => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
      </div>

      <button
        onClick={() => dispatch(openCreateModal())}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap"
      >
        <UserPlus size={16} />
        Add User
      </button>
    </div>
  )
}
