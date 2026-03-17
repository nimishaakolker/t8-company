'use client';
import { useAppSelector } from '@/hooks/useAppStore';

export function useProducts() {
  const products = useAppSelector((s) => s.company.products);
  return { products };
}
