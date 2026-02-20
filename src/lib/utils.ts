import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'EUR') {
  const locales: Record<string, string> = {
    'EUR': 'fr-FR',
    'USD': 'en-US',
    'MGA': 'fr-MG',
    'JPY': 'ja-JP',
    'INR': 'en-IN'
  };

  return new Intl.NumberFormat(locales[currency] || 'fr-FR', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
  }).format(new Date(date));
}
