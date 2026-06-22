import { useGetUsersQuery } from '../store/api'
import { Users, UserCheck, UserX, Shield } from 'lucide-react'

export default function StatsBar() {
  const { data: users = [] } = useGetUsersQuery({})

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Active', value: users.filter((u) => u.status === 'Active').length, icon: UserCheck, color: 'bg-green-50 text-green-600' },
    { label: 'Inactive', value: users.filter((u) => u.status === 'Inactive').length, icon: UserX, color: 'bg-red-50 text-red-500' },
    { label: 'Admins', value: users.filter((u) => u.role === 'Admin').length, icon: Shield, color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
          <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
            <Icon size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
