import Toolbar from './components/Toolbar'
import UserTable from './components/UserTable'
import UserModal from './components/UserModal'
import DeleteConfirmModal from './components/DeleteConfirmModal'
import StatsBar from './components/StatsBar'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-gray-900">User Management</h1>
          </div>
          <span className="text-xs text-gray-400 hidden sm:block">Powered by RTK Query + JSON Server</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <StatsBar />
        <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-5">
          <Toolbar />
          <UserTable />
        </div>
      </main>

      <UserModal />
      <DeleteConfirmModal />
    </div>
  )
}
