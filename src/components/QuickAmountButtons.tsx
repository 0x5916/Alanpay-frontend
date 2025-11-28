import React, { memo } from 'react';
import { Button, Col } from 'react-bootstrap';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';

interface QuickAmountButtonsProps {
  amounts: readonly number[];
  selectedAmount?: string;
  onAmountSelect: (amount: number) => void;
  disabled?: boolean;
  variant?: string;
  size?: 'sm' | 'lg';
}

export const QuickAmountButtons: React.FC<QuickAmountButtonsProps> = memo(({
  amounts,
  selectedAmount,
  onAmountSelect,
  disabled = false,
  variant = 'outline-primary',
  size,
}) => {
  const { formatCurrency } = useCurrencyFormatter();

  return (
    <>
      {amounts.map((amount) => (
        <Col xs={6} md={3} key={amount} className="mb-2">
          <Button
            variant={selectedAmount === amount.toString() ? variant.replace('outline-', '') : variant}
            className="w-100"
            onClick={() => onAmountSelect(amount)}
            disabled={disabled}
            size={size}
          >
            {formatCurrency(amount)}
          </Button>
        </Col>
      ))}
    </>
  );
});

QuickAmountButtons.displayName = 'QuickAmountButtons';
