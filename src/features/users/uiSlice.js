import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    search: '',
    roleFilter: '',
    statusFilter: '',
    modal: { open: false, mode: 'create', userId: null },
    deleteConfirm: { open: false, userId: null, userName: '' },
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload },
    setRoleFilter: (state, action) => { state.roleFilter = action.payload },
    setStatusFilter: (state, action) => { state.statusFilter = action.payload },
    openCreateModal: (state) => {
      state.modal = { open: true, mode: 'create', userId: null }
    },
    openEditModal: (state, action) => {
      state.modal = { open: true, mode: 'edit', userId: action.payload }
    },
    closeModal: (state) => {
      state.modal = { open: false, mode: 'create', userId: null }
    },
    openDeleteConfirm: (state, action) => {
      state.deleteConfirm = { open: true, ...action.payload }
    },
    closeDeleteConfirm: (state) => {
      state.deleteConfirm = { open: false, userId: null, userName: '' }
    },
  },
})

export const {
  setSearch,
  setRoleFilter,
  setStatusFilter,
  openCreateModal,
  openEditModal,
  closeModal,
  openDeleteConfirm,
  closeDeleteConfirm,
} = uiSlice.actions

export default uiSlice.reducer
