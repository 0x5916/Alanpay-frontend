import React, { useState, useCallback, useMemo } from 'react';
import { Card, Form, Button, Container, Row, Col, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faQrcode,
  faDollarSign
} from '@fortawesome/free-solid-svg-icons';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { StatusMessage } from '../components/StatusMessage';
import { validateAmount } from '../utils';
import { CURRENCY_LIMITS } from '../constants';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';
import { BackToDashboardButton } from '../components/BackToDashboard';
import { faUserAlt } from '@fortawesome/free-solid-svg-icons/faUserAlt';

const QRCode: React.FC = () => {
  const [amount, setAmount] = useState<string>('');
  const [userCount, setUserCount] = useState<string>('');
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>('');
  const { formatCurrency } = useCurrencyFormatter();

  const amountNumber = useMemo(() => parseFloat(amount), [amount]);
  const isValidAmount = useMemo(() => !validateAmount(amount), [amount]);

  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setError('');
    setQrCode(null); // Clear QR code when amount changes
  }, []);

  const handleUserCountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setUserCount(e.target.value);
    setError('');
    setQrCode(null); // Clear QR code when amount changes
  }, []);

  const handleGenerateQR = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateAmount(amount);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const response = await paymentAPI.generatePaymentRequestQR({amount: amount, max_user_count: userCount});
      
      if (response.success && response.data) {
        console.log('QR Code generated:', response.data);
        setQrCode(response.data);
      } else {
        setError(response.error || 'Failed to generate QR code');
      }
    } catch (err) {
      setError('An error occurred while generating QR code');
      console.error('QR generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [amount, userCount]);

  const infoMessage = "Generate a QR code for others to scan and pay you the specified amount.";
  const successMessage = useMemo(() => 
    `QR Code generated successfully! Others can scan this code to pay you ${formatCurrency(amountNumber)}.`,
    [formatCurrency, amountNumber]
  );

  return (
    <Layout>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card>
              <Card.Header>
                <h3 className="mb-0">
                  <FontAwesomeIcon icon={faQrcode} className="me-2 text-primary" />
                  Generate Payment QR Code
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

                <Form onSubmit={handleGenerateQR}>
                  <Form.Group className="mb-3">
                    <Form.Label>Amount to Request</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faDollarSign} />
                      </InputGroup.Text>
                      <Form.Control
                        type="number"
                        min={CURRENCY_LIMITS.MIN_AMOUNT}
                        step="0.01"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="0.00"
                        required
                        disabled={isGenerating}
                      />
                    </InputGroup>
                    <Form.Label>Request user amount</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUserAlt} />
                      </InputGroup.Text>
                      <Form.Control
                        type="number"
                        min={CURRENCY_LIMITS.MIN_USER_COUNT}
                        step="1"
                        value={userCount}
                        onChange={handleUserCountChange}
                        placeholder="0"
                        required
                        disabled={isGenerating}
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      Enter the user count to request payment from.
                    </Form.Text>
                  </Form.Group>

                  <div className="d-grid gap-2 mb-3">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      disabled={isGenerating || !amount || !isValidAmount}
                    >
                      <FontAwesomeIcon icon={faQrcode} className="me-2" />
                      {isGenerating ? 'Generating...' : 'Generate QR Code'}
                    </Button>
                  </div>
                </Form>

                {qrCode && (
                  <Card className="mt-4">
                    <Card.Header>
                      <h5 className="mb-0">
                        Payment QR Code - {formatCurrency(amountNumber)}
                      </h5>
                    </Card.Header>
                    <Card.Body className="text-center">
                      <div className="mb-3">
                        <img
                          src={`data:image/png;base64,${qrCode}`} 
                          alt="Payment QR Code"
                          className="img-fluid w-100"
                          style={{
                            maxWidth: '300px',
                            objectFit: 'contain',
                            backgroundColor: 'rgb(255, 255, 255)'
                          }}
                        />
                      </div>
                      <StatusMessage
                        type="success"
                        message={successMessage}
                      />
                    </Card.Body>
                  </Card>
                )}

                <div className="d-grid mt-3">
                  <BackToDashboardButton />
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default QRCode;
