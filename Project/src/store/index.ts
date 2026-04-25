import { configureStore } from '@reduxjs/toolkit';
import moviesReducer from './moviesSlice';
import userReducer from './userSlice'
import modalReducer from './modalSlice'

export const store = configureStore({
    reducer: {
        movies: moviesReducer,
        user: userReducer,
        modal: modalReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;