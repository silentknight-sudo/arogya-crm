import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatDate = (timestamp: any) => {
  if (!timestamp) return 'N/A';
  try {
    // This will work for Firestore Timestamps
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('en-US').format(date);
  } catch (e) {
    // This will work for JS Date objects
    if (timestamp instanceof Date) {
      return new Intl.DateTimeFormat('en-US').format(timestamp);
    }
    // If it's neither, return 'Invalid Date'
    return 'Invalid Date';
  }
}

export const formatCurrency = (amount: number, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', { 
        style: 'currency', 
        currency,
        currencyDisplay: 'symbol' 
    }).format(amount);
}
