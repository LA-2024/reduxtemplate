import { configureStore } from '@reduxjs/toolkit'
import { usersApi } from './api'
import uiReducer from '../features/users/uiSlice'

export const store = configureStore({
  reducer: {
    [usersApi.reducerPath]: usersApi.reducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersApi.middleware),
})
