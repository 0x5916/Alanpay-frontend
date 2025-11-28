import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCurrencyFormatter } from './useCurrencyFormatter';

export const useBalance = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, refreshUser, isLoading: authLoading } = useAuth();
  const { formatCurrency } = useCurrencyFormatter();

  const balance = useMemo(() => user?.balance ?? 0, [user?.balance]);
  const isLoading = useMemo(() => authLoading || isRefreshing, [authLoading, isRefreshing]);
  
  const formattedBalance = useMemo(() => formatCurrency(balance), [balance, formatCurrency]);

  const refreshBalance = useCallback(async () => {
    try {
      setIsRefreshing(true);
      setError(null);
      await refreshUser();
    } catch (err) {
      setError('Failed to refresh balance');
      console.error('Balance refresh error:', err);
    } finally {
      setIsRefreshing(false);
    }
  }, [refreshUser]);

  useEffect(() => {
    if (user && error) {
      setError(null);
    }
  }, [user, error]);

  return {
    balance,
    formattedBalance,
    isLoading,
    error,
    refreshBalance,
    hasBalance: balance > 0,
    canAfford: (amount: number) => balance >= amount,
  };
};
