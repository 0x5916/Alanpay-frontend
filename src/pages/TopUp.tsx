import React, { useState, useCallback, useMemo } from 'react';
import { Card, Form, Container, Row, Col, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlusCircle,
  faDollarSign,
} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useBalance } from '../hooks/useBalance';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { StatusMessage } from '../components/StatusMessage';
import { QuickAmountButtons } from '../components/QuickAmountButtons';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { validateAmount } from '../utils';
import { CURRENCY_LIMITS, QUICK_AMOUNTS } from '../constants';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';
import { BackToDashboardButton } from '../components/BackToDashboard';

const TopUp: React.FC = () => {
  const navigate = useNavigate();
  const { refreshBalance } = useBalance();
  const [amount, setAmount] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const { formatCurrency } = useCurrencyFormatter();

  const validationError = useMemo(() => 
    validateAmount(amount, undefined, CURRENCY_LIMITS.MAX_TOPUP),
    [amount]
  );

  const handleQuickAmount = useCallback((quickAmount: number) => {
    setAmount(quickAmount.toString());
    setError('');
    setSuccess('');
  }, []);

  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setError('');
    setSuccess('');
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await paymentAPI.topup({ amount: amount });
      console.log('Top-up response:', response);
      console.log('Transaction data:', response.data);
      
      if (response.success && response.data) {
        // Refresh balance
        await refreshBalance();
        
        // Navigate to transaction details page with transaction data
        navigate('/transaction-details', {
          state: { transaction: response.data }
        });
      } else {
        console.log('Top-up failed:', response.error);
        setError(response.error || 'Top-up failed. Please try again.');
      }
    } catch (err) {
      console.error('Top-up error:', err);
      setError('An error occurred during top-up');
    } finally {
      setIsSubmitting(false);
    }
  }, [amount, validationError, refreshBalance, navigate]);

  const infoMessage = `Add money to your account. Maximum top-up amount is ${formatCurrency(CURRENCY_LIMITS.MAX_TOPUP)} per transaction.`;

  return (
    <Layout>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card>
              <Card.Header>
                <h3 className="mb-0">
                  <FontAwesomeIcon icon={faPlusCircle} className="me-2 text-success" />
                  Top Up Account
                </h3>
              </Card.Header>
              <Card.Body>
                <StatusMessage
                  type="info"
                  message={infoMessage}
                />

                {error && (
                  <StatusMessage
                    type="error"
                    message={error}
                  />
                )}

                {success && (
                  <StatusMessage
                    type="success"
                    message={success}
                  />
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Amount</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faDollarSign} />
                      </InputGroup.Text>
                      <Form.Control
                        type="number"
                        min={CURRENCY_LIMITS.MIN_AMOUNT}
                        max={CURRENCY_LIMITS.MAX_TOPUP}
                        step="0.01"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="0.00"
                        required
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      Enter amount between ${CURRENCY_LIMITS.MIN_AMOUNT} and {formatCurrency(CURRENCY_LIMITS.MAX_TOPUP)}
                    </Form.Text>
                  </Form.Group>

                  <Row className="mb-3">
                    <Col xs={12}>
                      <Form.Label>Quick Amount Selection</Form.Label>
                    </Col>
                    <QuickAmountButtons
                      amounts={QUICK_AMOUNTS.TOPUP}
                      selectedAmount={amount}
                      onAmountSelect={handleQuickAmount}
                      disabled={isSubmitting}
                      variant="outline-success"
                    />
                  </Row>

                  <div className="d-grid gap-2">
                    {isSubmitting ? (
                      <LoadingSpinner text="Processing top-up..." />
                    ) : (
                      <>
                        <button 
                          type="submit" 
                          className="btn btn-success btn-lg"
                          disabled={!amount || !!validationError}
                        >
                          <FontAwesomeIcon icon={faPlusCircle} className="me-2" />
                          Top Up Account
                        </button>
                        
                        <BackToDashboardButton />
                      </>
                    )}
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default TopUp;
