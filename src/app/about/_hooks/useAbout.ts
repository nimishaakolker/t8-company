'use client';
import { useAppSelector } from '@/hooks/useAppStore';

export function useAbout() {
  const milestones = useAppSelector((s) => s.company.milestones);
  const meta       = useAppSelector((s) => s.company.meta);
  return { milestones, meta };
}
