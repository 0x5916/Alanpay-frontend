export const CURRENCY_LIMITS = {
  MIN_AMOUNT: 0.01,
  MAX_TOPUP: 10000,
  MAX_WITHDRAWAL: 10000,
  MAX_TRANSFER: 10000,
  MIN_USER_COUNT: 1,
} as const;

export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  MIN_AMOUNT: `Minimum amount is $${CURRENCY_LIMITS.MIN_AMOUNT}`,
  MAX_TOPUP: `Maximum top-up amount is $${CURRENCY_LIMITS.MAX_TOPUP}`,
  MAX_WITHDRAWAL: `Maximum withdrawal amount is $${CURRENCY_LIMITS.MAX_WITHDRAWAL}`,
  MAX_TRANSFER: `Maximum transfer amount is $${CURRENCY_LIMITS.MAX_TRANSFER}`,
  INVALID_AMOUNT: 'Please enter a valid amount',
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters long',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  USERNAME_REQUIRED: 'Please enter recipient username',
} as const;

export const QUICK_AMOUNTS = {
  TOPUP: [10, 25, 50, 100],
  WITHDRAWAL: [10, 25, 50, 100],
  TRANSFER: [5, 10, 20, 50],
} as const;

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  TOPUP: '/topup',
  WITHDRAW: '/withdraw',
  TRANSFER: '/transfer',
  HISTORY: '/history',
  QRCODE: '/qrcode',
  QUICKPAY: '/quick-pay',
} as const;

export const API_ENDPOINTS = {
  TOKEN: '/token',
  REGISTER: '/register',
  LOGOUT: '/logout',
  PROFILE: '/profile',
  TOPUP: '/pay/topup',
  WITHDRAW: '/pay/withdraw',
  TRANSFER: '/pay/transfer',
  HISTORY: '/pay/history',
  QR_GENERATE_REQUEST: '/pay/qrcode/request',
  QR_GENERATE_SEND: '/pay/qrcode/send',
  QR_SCAN_REQUEST: '/pay/qrcode/scan/request',
  QR_SCAN_SEND: '/pay/qrcode/scan/send',
  QR_SCAN_INFO: '/pay/qrcode/uuid/',
} as const;

export const TRANSACTION_TYPES = {
  TOPUP: 'topup',
  WITHDRAW: 'withdraw',
  TRANSFER: 'transfer',
  QRCODE: 'qrcode',
} as const;

export const LOCAL_STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  USER_PREFERENCES: 'user_preferences',
} as const;
