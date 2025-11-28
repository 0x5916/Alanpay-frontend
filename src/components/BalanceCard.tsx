import React, { memo } from 'react';
import { Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDollarSign } from '@fortawesome/free-solid-svg-icons';
import { useBalance } from '../hooks/useBalance';

interface BalanceCardProps {
  showIcon?: boolean;
  variant?: string;
  className?: string;
}

export const BalanceCard: React.FC<BalanceCardProps> = memo(({
  showIcon = true,
  variant = 'primary',
  className = '',
}) => {
  const { formattedBalance, isLoading } = useBalance();

  return (
    <Card className={`bg-${variant} text-white ${className}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <Card.Title as="h5">Current Balance</Card.Title>
            <h2 className="mb-0">
              {isLoading ? 'Loading...' : formattedBalance}
            </h2>
          </div>
          {showIcon && (
            <div>
              <FontAwesomeIcon
                icon={faDollarSign}
                size="3x"
                className="opacity-75"
              />
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
});

BalanceCard.displayName = 'BalanceCard';
