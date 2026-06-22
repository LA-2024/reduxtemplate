import { useDispatch, useSelector } from 'react-redux'
import { AlertTriangle } from 'lucide-react'
import { closeDeleteConfirm } from '../features/users/uiSlice'
import { useDeleteUserMutation } from '../store/api'

export default function DeleteConfirmModal() {
  const dispatch = useDispatch()
  const { open, userId, userName } = useSelector((s) => s.ui.deleteConfirm)
  const [deleteUser, { isLoading }] = useDeleteUserMutation()

  if (!open) return null

  const handleDelete = async () => {
    await deleteUser(userId).unwrap()
    dispatch(closeDeleteConfirm())
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="text-red-600" size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900">Delete User</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Are you sure you want to delete <span className="font-medium text-gray-700">{userName}</span>? This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => dispatch(closeDeleteConfirm())}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50 transition-colors"
          >
            {isLoading ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
