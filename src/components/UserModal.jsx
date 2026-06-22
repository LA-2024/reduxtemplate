import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X } from 'lucide-react'
import { closeModal } from '../features/users/uiSlice'
import {
  useCreateUserMutation,
  useUpdateUserMutation,
  useGetUserByIdQuery,
} from '../store/api'

const ROLES = ['Admin', 'Editor', 'Viewer']
const STATUSES = ['Active', 'Inactive']
const DEPARTMENTS = ['Engineering', 'Marketing', 'Design', 'HR', 'Finance', 'Operations']

const defaultForm = { name: '', email: '', role: 'Viewer', status: 'Active', department: 'Engineering' }

export default function UserModal() {
  const dispatch = useDispatch()
  const { open, mode, userId } = useSelector((s) => s.ui.modal)
  const [form, setForm] = useState(defaultForm)
  const [errors, setErrors] = useState({})

  const { data: user } = useGetUserByIdQuery(userId, { skip: !userId })
  const [createUser, { isLoading: creating }] = useCreateUserMutation()
  const [updateUser, { isLoading: updating }] = useUpdateUserMutation()

  useEffect(() => {
    if (mode === 'edit' && user) {
      setForm({ name: user.name, email: user.email, role: user.role, status: user.status, department: user.department })
    } else {
      setForm(defaultForm)
    }
    setErrors({})
  }, [mode, user, open])

  if (!open) return null

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    try {
      if (mode === 'create') await createUser(form).unwrap()
      else await updateUser({ id: userId, ...form }).unwrap()
      dispatch(closeModal())
    } catch {}
  }

  const field = (key, label, type = 'text') => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors[key] ? 'border-red-400' : 'border-gray-300'}`}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  )

  const select = (key, label, options) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )

  const isLoading = creating || updating

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {mode === 'create' ? 'Add New User' : 'Edit User'}
          </h2>
          <button onClick={() => dispatch(closeModal())} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {field('name', 'Full Name')}
          {field('email', 'Email Address', 'email')}
          <div className="grid grid-cols-2 gap-4">
            {select('role', 'Role', ROLES)}
            {select('status', 'Status', STATUSES)}
          </div>
          {select('department', 'Department', DEPARTMENTS)}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => dispatch(closeModal())}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {isLoading ? 'Saving…' : mode === 'create' ? 'Create User' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
