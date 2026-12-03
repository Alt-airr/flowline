'use client';

import { useDispatch, useSelector } from 'react-redux';

import type { TAppDispatch, TRootState } from '@/store';

export const useAppDispatch = () => useDispatch<TAppDispatch>();
export const useAppState = useSelector.withTypes<TRootState>();
