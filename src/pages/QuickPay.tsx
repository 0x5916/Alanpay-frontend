import React, { useState, useCallback, useMemo } from 'react';
import { Card, Form, Button, Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faQrcode
} from '@fortawesome/free-solid-svg-icons';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { StatusMessage } from '../components/StatusMessage';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';
import { BackToDashboardButton } from '../components/BackToDashboard';

const QuickPay: React.FC = () => {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>('');
  const { formatCurrency } = useCurrencyFormatter();

  const handleGenerateQR = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    setIsGenerating(true);
    setError('');

    try {
      const response = await paymentAPI.generatePaymentSendQR();
      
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
  }, []);

  const infoMessage = "Generate a QR code for others to scan and pay them directly from your balance.";
  const successMessage = useMemo(() => 
    `QR Code generated successfully!`,
    [formatCurrency]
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
                  <div className="d-grid gap-2 mb-3">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      disabled={isGenerating}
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
                        Payment QR
                      </h5>
                    </Card.Header>
                    <Card.Body className="text-center">
                      <div className="mb-3">
                        <img
                          src={`data:image/png;base64,${qrCode}`} 
                          alt="Quick Pay QR Code"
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

export default QuickPay;
