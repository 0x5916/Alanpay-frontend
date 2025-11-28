import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type { 
  User, 
  Transaction, 
  LoginRequest, 
  RegisterRequest, 
  TopupRequest, 
  WithdrawRequest, 
  TransferRequest,
  RecieveQRRequest as PaymentRequestQR,
  QRCodeResponse,
  ApiResponse
} from '../types';
import { API_ENDPOINTS, LOCAL_STORAGE_KEYS, ROUTES } from '../constants';

class PaymentAPIService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor(baseURL: string = import.meta.env.VITE_API_URL || 'http://localhost:8000/') {
    this.api = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000, // 10 second timeout
    });
    
    this.token = this.getStoredToken();
    if (this.token) {
      this.setAuthHeader(this.token);
    }

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        // Only redirect to login on 401 if it's not a registration or login request
        if (error.response?.status === 401) {
          const requestUrl = error.config?.url || '';
          const isAuthEndpoint = requestUrl.includes(API_ENDPOINTS.REGISTER) || 
                                 requestUrl.includes(API_ENDPOINTS.TOKEN);
          
          if (!isAuthEndpoint) {
            this.clearToken();
            window.location.href = ROUTES.LOGIN;
          }
        }
        return Promise.reject(error);
      }
    );

    // Request interceptor for adding auth header
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getStoredToken();
        if (token && !config.headers.Authorization) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  private getStoredToken(): string | null {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith(`${LOCAL_STORAGE_KEYS.ACCESS_TOKEN}=`))
      ?.split('=')[1] || null;
  }

  private setAuthHeader(token: string): void {
    this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  private clearAuthHeader(): void {
    delete this.api.defaults.headers.common['Authorization'];
  }

  setToken(token: string): void {
    this.token = token;
    document.cookie = `${LOCAL_STORAGE_KEYS.ACCESS_TOKEN}=${token}; path=/`;
    this.setAuthHeader(token);
  }

  clearToken(): void {
    this.token = null;
    document.cookie = `${LOCAL_STORAGE_KEYS.ACCESS_TOKEN}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    this.clearAuthHeader();
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<ApiResponse<{ token: string }>> {
    try {
      // Create form data for OAuth2PasswordRequestForm
      const formData = new FormData();
      formData.append('grant_type', 'password');
      formData.append('username', credentials.username);
      formData.append('password', credentials.password);

      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.TOKEN, formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
      
      if (!response.data.access_token) {
        return { success: false, error: 'No access token received' };
      }
      
      const token = response.data.access_token;
      return { success: true, data: { token } };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Login failed',
      };
    }
  }

  async register(data: RegisterRequest): Promise<ApiResponse<{ user: User }>> {
    try {
      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.REGISTER, {
        username: data.username,
        password: data.password
      });
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Registration failed',
      };
    }
  }

  async logout(): Promise<void> {
    try {
      await this.api.post(API_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearToken();
    }
  }

  // User endpoints
  async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      const response: AxiosResponse = await this.api.get(API_ENDPOINTS.PROFILE);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch user data',
      };
    }
  }

  // Transaction endpoints
  async topup(data: TopupRequest): Promise<ApiResponse<Transaction>> {
    try {
      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.TOPUP, data);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Top-up failed',
      };
    }
  }

  async withdraw(data: WithdrawRequest): Promise<ApiResponse<Transaction>> {
    try {
      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.WITHDRAW, data);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Withdrawal failed',
      };
    }
  }

  async transfer(data: TransferRequest): Promise<ApiResponse<Transaction>> {
    try {
      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.TRANSFER, data);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Transfer failed',
      };
    }
  }


  async getQRCodeData(token: string): Promise<ApiResponse<QRCodeResponse>> {
    try {
      const response: AxiosResponse = await this.api.get(`${API_ENDPOINTS.QR_SCAN_INFO}${token}`);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch QR code data',
      };
    }
  }

  async getTransactionHistory(): Promise<ApiResponse<Transaction[]>> {
    try {
      const response: AxiosResponse = await this.api.get(API_ENDPOINTS.HISTORY);
      return { success: true, data: response.data.balances };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch transaction history',
      };
    }
  }

  async generatePaymentRequestQR(data: PaymentRequestQR): Promise<ApiResponse<string>> {
    try {
      const response: AxiosResponse = await this.api.post(
        API_ENDPOINTS.QR_GENERATE_REQUEST, data
      );
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to generate QR code',
      };
    }
  }

  async generatePaymentSendQR(): Promise<ApiResponse<string>> {
    try {
      const response: AxiosResponse = await this.api.post(API_ENDPOINTS.QR_GENERATE_SEND);
      return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to generate QR code',
      };
    }
  }
}

// Create a singleton instance
export const paymentAPI = new PaymentAPIService();
export default paymentAPI;
