import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { articlesApi } from './articlesApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [articlesApi.reducerPath]: articlesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(articlesApi.middleware),
});
