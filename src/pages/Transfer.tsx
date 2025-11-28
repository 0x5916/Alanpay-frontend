import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Container, Row, Col, InputGroup } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faExchangeAlt,
  faDollarSign,
  faUser,
  faComment,
  faPaperPlane,
  faQrcode,
} from '@fortawesome/free-solid-svg-icons';
import { useBalance } from '../hooks/useBalance';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { BackToDashboardButton } from '../components/BackToDashboard';
import { StatusMessage } from '../components/StatusMessage';

const Transfer: React.FC = () => {
  const { balance, refreshBalance } = useBalance();
  const { token: urlToken } = useParams<{ token: string }>();
  const [formData, setFormData] = useState({
    recipient_username: '',
    amount: '',
    description: '',
  });
  const [token, setToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  // Set token from URL parameter on component mount
  useEffect(() => {
    if (urlToken) {
      setToken(urlToken);
      // Fetch token data from server
      const fetchTokenData = async () => {
        try {
          const response = await paymentAPI.getQRCodeData(urlToken);
          if (response.success && response.data) {
            const tokenData = response.data;
            if (tokenData.qr_type === 'request_payment' && tokenData.amount !== undefined) {
              setFormData({
                recipient_username: '',
                amount: tokenData.amount.toString(),
                description: '',
              });
            }
          } else {
            setError(response.error || 'Invalid QR code token');
          }
        } catch (err) {
          setError('Failed to fetch QR code data');
          console.log('URL token fetch error:', err);
        }
      };
      
      fetchTokenData();
    }
  }, [urlToken]);

  const quickAmounts = [5, 10, 20, 50];

  // Check if form has any values
  const hasFormData = formData.recipient_username.trim() || formData.amount;
  
  // Check if token has value
  const hasToken = token.trim();
  
  // Determine field states
  const isTokenDisabled = !!hasFormData;
  const isFormDisabled = !!hasToken;

  const handleTokenChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const tokenValue = e.target.value;
    setToken(tokenValue);
    setError('');
    setSuccess('');
    
    // If token is provided, fetch data from server
    if (tokenValue.trim()) {
      try {
        const response = await paymentAPI.getQRCodeData(tokenValue.trim());
        if (response.success && response.data) {
          const tokenData = response.data;
          // Auto-fill form based on QR code type and data
          if (tokenData.qr_type === 'request' && tokenData.amount !== undefined) {
            setFormData(prev => ({
              ...prev,
              recipient_username: '', // For request type, we don't have recipient info
              amount: tokenData.amount!.toString(),
              description: prev.description,
            }));
          }
          // Add other QR types handling here if needed
        } else {
          setError(response.error || 'Invalid QR code token');
        }
      } catch (err) {
        setError('Failed to fetch QR code data');
        console.log('Token data fetch error:', err);
      }
    } else {
      // If token is cleared, clear the form data that came from the token
      setFormData({
        recipient_username: '',
        amount: '',
        description: '',
      });
    }
  };

  const handleQuickAmount = (quickAmount: number) => {
    setFormData(prev => ({ ...prev, amount: quickAmount.toString() }));
    setError('');
    setSuccess('');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const validateForm = (): boolean => {
    const { recipient_username, amount } = formData;
    const numAmount = parseFloat(amount);
    
    if (!recipient_username.trim()) {
      setError('Please enter recipient username');
      return false;
    }

    if (!amount || isNaN(numAmount)) {
      setError('Please enter a valid amount');
      return false;
    }

    if (numAmount < 0.01) {
      setError('Minimum transfer amount is $0.01');
      return false;
    }

    if (numAmount > balance) {
      setError('Insufficient balance for this transfer');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const transferData = {
        recipient_username: formData.recipient_username.trim(),
        amount: formData.amount,
        description: formData.description.trim() || undefined,
      };

      const response = await paymentAPI.transfer(transferData);
      console.log('Transfer response:', response);
      
      if (response.success) {
        const successMsg = `Successfully transferred ${new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(parseFloat(formData.amount))} to ${formData.recipient_username}!`;
        console.log('Setting success message:', successMsg);
        setSuccess(successMsg);
        
        // Refresh balance
        await refreshBalance();
        
        // Clear form
        setFormData({
          recipient_username: '',
          amount: '',
          description: '',
        });
      } else {
        console.log('Transfer failed:', response.error);
        setError(response.error || 'Transfer failed. Please try again.');
      }
    } catch (err) {
      console.error('Transfer error:', err);
      setError('An error occurred during transfer');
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
                  <FontAwesomeIcon icon={faExchangeAlt} className="me-2 text-info" />
                  Transfer Money
                </h3>
              </Card.Header>
              <Card.Body>
                <StatusMessage
                  type="info"
                  message="Send money to another user. Make sure you have the correct username."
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
                  {urlToken && (
                    <Form.Group className="mb-3">
                      <Form.Label>QR Code Token</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>
                          <FontAwesomeIcon icon={faQrcode} />
                        </InputGroup.Text>
                        <Form.Control
                          type="text"
                          value={token}
                          onChange={handleTokenChange}
                          placeholder="Scan or paste QR code token"
                          disabled={isSubmitting || isTokenDisabled}
                        />
                      </InputGroup>
                      <Form.Text className="text-muted">
                        Enter a payment token to auto-fill transfer details, or use the form below
                      </Form.Text>
                    </Form.Group>
                  )}

                  <Form.Group className="mb-3">
                    <Form.Label>Recipient Username</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUser} />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        name="recipient_username"
                        value={formData.recipient_username}
                        onChange={handleChange}
                        placeholder="Enter recipient's username"
                        required
                        disabled={isSubmitting || isFormDisabled}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Transfer Amount</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faDollarSign} />
                      </InputGroup.Text>
                      <Form.Control
                        type="number"
                        name="amount"
                        min="0.01"
                        step="0.01"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        required
                        disabled={isSubmitting || isFormDisabled}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Description (Optional)</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faComment} />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="What's this transfer for?"
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Row className="mb-3">
                    <Col xs={12}>
                      <Form.Label>Quick Amount Selection</Form.Label>
                    </Col>
                    {quickAmounts.map((quickAmount) => (
                      <Col xs={6} md={3} key={quickAmount} className="mb-2">
                        <Button
                          variant={formData.amount === quickAmount.toString() ? 'info' : 'outline-info'}
                          className="w-100"
                          onClick={() => handleQuickAmount(quickAmount)}
                          disabled={isSubmitting || isFormDisabled}
                        >
                          {formatCurrency(quickAmount)}
                        </Button>
                      </Col>
                    ))}
                  </Row>

                  <div className="d-grid gap-2">
                    <Button 
                      type="submit" 
                      variant="info" 
                      size="lg"
                      disabled={isSubmitting || !formData.recipient_username || !formData.amount}
                    >
                      <FontAwesomeIcon icon={faPaperPlane} className="me-2" />
                      {isSubmitting ? 'Sending...' : 'Send Transfer'}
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

export default Transfer;
