import { CURRENCY_LIMITS, VALIDATION_MESSAGES } from '../constants';

export const validateAmount = (
  amount: string,
  balance?: number,
  maxAmount?: number
): string | null => {
  const numAmount = parseFloat(amount);
  
  if (!amount || isNaN(numAmount)) {
    return VALIDATION_MESSAGES.INVALID_AMOUNT;
  }

  if (numAmount < CURRENCY_LIMITS.MIN_AMOUNT) {
    return VALIDATION_MESSAGES.MIN_AMOUNT;
  }

  if (maxAmount && numAmount > maxAmount) {
    return `Maximum amount is $${maxAmount.toLocaleString()}`;
  }

  if (balance !== undefined && numAmount > balance) {
    return VALIDATION_MESSAGES.INSUFFICIENT_BALANCE;
  }

  return null;
};

export const validatePassword = (password: string): string | null => {
  if (password.length < 8) {
    return VALIDATION_MESSAGES.PASSWORD_MIN_LENGTH;
  }
  return null;
};

export const validatePasswordConfirmation = (
  password: string,
  confirmPassword: string
): string | null => {
  if (password !== confirmPassword) {
    return VALIDATION_MESSAGES.PASSWORDS_DONT_MATCH;
  }
  return null;
};

export const validateUsername = (username: string): string | null => {
  if (!username.trim()) {
    return VALIDATION_MESSAGES.USERNAME_REQUIRED;
  }
  return null;
};

export const formatCurrency = (
  value: number,
  options: { locale?: string; currency?: string } = {}
): string => {
  const { locale = 'en-US', currency = 'USD' } = options;
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);
};

export const formatDate = (
  dateString: string,
  options: Intl.DateTimeFormatOptions = {}
): string => {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };
  
  return new Date(dateString).toLocaleString('en-US', defaultOptions);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: number;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait) as any;
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
