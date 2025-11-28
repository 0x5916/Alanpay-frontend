interface EnvironmentConfig {
  API_URL: string;
  APP_NAME: string;
  IS_DEVELOPMENT: boolean;
  IS_PRODUCTION: boolean;
}

const config: EnvironmentConfig = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Payment System',
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,
};

export default config;
