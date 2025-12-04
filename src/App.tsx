import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ROUTES } from './constants';

// Lazy load pages for better performance
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const TopUp = lazy(() => import('./pages/TopUp'));
const Withdraw = lazy(() => import('./pages/Withdraw'));
const Transfer = lazy(() => import('./pages/Transfer'));
const History = lazy(() => import('./pages/History'));
const QRCode = lazy(() => import('./pages/QRCode'));
const QuickPay = lazy(() => import('./pages/QuickPay'));
const TransactionDetails = lazy(() => import('./pages/TransactionDetails'));

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Suspense fallback={<LoadingSpinner fullScreen text="Loading page..." />}>
            <Routes>
              {/* Public Routes */}
              <Route path={ROUTES.LOGIN} element={<Login />} />
              <Route path={ROUTES.REGISTER} element={<Register />} />
              
              {/* Protected Routes */}
              <Route 
                path={ROUTES.DASHBOARD} 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.TOPUP} 
                element={
                  <ProtectedRoute>
                    <TopUp />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.WITHDRAW} 
                element={
                  <ProtectedRoute>
                    <Withdraw />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.TRANSFER} 
                element={
                  <ProtectedRoute>
                    <Transfer />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/transfer/:token" 
                element={
                  <ProtectedRoute>
                    <Transfer />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.HISTORY} 
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/transaction-details" 
                element={
                  <ProtectedRoute>
                    <TransactionDetails />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.QRCODE} 
                element={
                  <ProtectedRoute>
                    <QRCode />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path={ROUTES.QUICKPAY} 
                element={
                  <ProtectedRoute>
                    <QuickPay />
                  </ProtectedRoute>
                } 
              />
              {/* Default redirect */}
              <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
              <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
