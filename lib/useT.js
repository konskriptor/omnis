'use client';
import { usePathname } from 'next/navigation';
import { limbaDin } from '@/lib/limba';
// limba paginii, in componentele care ruleaza in browser
export const useLimba = () => limbaDin(usePathname());
