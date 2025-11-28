export interface User {
  id: string;
  username: string;
  balance: number;
}

export interface Transaction {
  id: string;
  type: 'topup' | 'withdraw' | 'transfer_sent' | 'transfer_received' | 'qr_payment';
  amount: number;
  description?: string;
  recipient?: string;
  timestamp: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  confirm_password: string;
}

export interface TopupRequest {
  amount: string;
}

export interface WithdrawRequest {
  amount: string;
}

export interface TransferRequest {
  recipient_username: string;
  amount: string;
  description?: string;
}

export interface RecieveQRRequest {
  amount: string;
  max_user_count: string;
};

export interface QRCodeResponse {
  qr_id: string;
  qr_type: string;
  amount?: number;
  expire?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (credentials: LoginRequest) => Promise<boolean>;
  logout: () => void;
  register: (data: RegisterRequest) => Promise<boolean>;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
}
