import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import uiReducer      from '@/store/slices/uiSlice';
import companyReducer from '@/store/slices/companySlice';

export const store = configureStore({
  reducer: {
    ui:      uiReducer,
    company: companyReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks — always use these, never plain useSelector / useDispatch
export const useAppDispatch: () => AppDispatch                      = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState>        = useSelector;
