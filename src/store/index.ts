import { configureStore } from '@reduxjs/toolkit';
import { contactsApi } from './api/contactsApi';
import favoriteReducer from './slices/favoriteSlice';

export const store = configureStore({
  reducer: {
    favorites: favoriteReducer,

    [contactsApi.reducerPath]: contactsApi.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      contactsApi.middleware
    )
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;
