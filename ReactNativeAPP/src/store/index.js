import { configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';
import homeReducer from './slices/homeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    home: homeReducer,
  },
});
