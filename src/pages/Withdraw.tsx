import React, { useState } from 'react';
import { Card, Form, Button, Container, Row, Col, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMinusCircle,
  faDollarSign,
} from '@fortawesome/free-solid-svg-icons';
import { useBalance } from '../hooks/useBalance';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { BackToDashboardButton } from '../components/BackToDashboard';
import { StatusMessage } from '../components/StatusMessage';

const Withdraw: React.FC = () => {
  const { balance, refreshBalance } = useBalance();
  const [amount, setAmount] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const quickAmounts = [10, 25, 50, 100];

  const handleQuickAmount = (quickAmount: number) => {
    if (quickAmount <= balance) {
      setAmount(quickAmount.toString());
      setError('');
      setSuccess('');
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setError('');
    setSuccess('');
  };

  const validateAmount = (): boolean => {
    const numAmount = parseFloat(amount);
    
    if (!amount || isNaN(numAmount)) {
      setError('Please enter a valid amount');
      return false;
    }

    if (numAmount < 0.01) {
      setError('Minimum withdrawal amount is $0.01');
      return false;
    }

    if (numAmount > balance) {
      setError('Insufficient balance for this withdrawal');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateAmount()) {
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await paymentAPI.withdraw({ amount: amount });
      console.log('Withdraw response:', response);
      
      if (response.success) {
        const successMsg = `Successfully withdrew ${new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(parseFloat(amount))} from your account!`;
        console.log('Setting success message:', successMsg);
        setSuccess(successMsg);
        
        // Refresh balance
        await refreshBalance();
        
        // Clear form
        setAmount('');
      } else {
        console.log('Withdraw failed:', response.error);
        setError(response.error || 'Withdrawal failed. Please try again.');
      }
    } catch (err) {
      console.error('Withdrawal error:', err);
      setError('An error occurred during withdrawal');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <Layout>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card>
              <Card.Header>
                <h3 className="mb-0">
                  <FontAwesomeIcon icon={faMinusCircle} className="me-2 text-warning" />
                  Withdraw Money
                </h3>
              </Card.Header>
              <Card.Body>
                <StatusMessage
                  type="info"
                  message="Withdraw money from your account. You can only withdraw up to your current balance."
                />

                <div className="mb-3">
                  <Card className="bg-light">
                    <Card.Body>
                      <Card.Title as="h6">Current Balance</Card.Title>
                      <h4 className="text-primary mb-0">
                        {formatCurrency(balance)}
                      </h4>
                    </Card.Body>
                  </Card>
                </div>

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
                        min="0.01"
                        max={balance}
                        step="0.01"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="0.00"
                        required
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      Enter amount up to {formatCurrency(balance)}
                    </Form.Text>
                  </Form.Group>

                  <Row className="mb-3">
                    <Col xs={12}>
                      <Form.Label>Quick Amount Selection</Form.Label>
                    </Col>
                    {quickAmounts.map((quickAmount) => (
                      <Col xs={6} md={3} key={quickAmount} className="mb-2">
                        <Button
                          variant={amount === quickAmount.toString() ? 'warning' : 'outline-warning'}
                          className="w-100"
                          onClick={() => handleQuickAmount(quickAmount)}
                          disabled={isSubmitting || quickAmount > balance}
                        >
                          {formatCurrency(quickAmount)}
                        </Button>
                      </Col>
                    ))}
                  </Row>

                  <div className="d-grid gap-2">
                    <Button 
                      type="submit" 
                      variant="warning" 
                      size="lg"
                      disabled={isSubmitting || !amount || balance === 0}
                    >
                      <FontAwesomeIcon icon={faMinusCircle} className="me-2" />
                      {isSubmitting ? 'Processing...' : 'Withdraw Money'}
                    </Button>
                    
                    <BackToDashboardButton />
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

export default Withdraw;
