import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge Tailwind classes safely.
 * Combines clsx conditional logic with twMerge conflict resolution.
 * Usage: cn('px-4', isActive && 'bg-brown', className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
