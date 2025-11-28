import React, { useState, useEffect } from 'react';
import { Card, Table, Container, Row, Col, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHistory,
  faPlusCircle,
  faMinusCircle,
  faExchangeAlt,
  faInfoCircle,
  faQrcode,
} from '@fortawesome/free-solid-svg-icons';
import type { Transaction } from '../types';
import paymentAPI from '../services/api';
import Layout from '../components/Layout';
import { LoadingSpinner } from '../components';
import { BackToDashboardButton } from '../components/BackToDashboard';

const History: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchTransactionHistory();
  }, []);

  const fetchTransactionHistory = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await paymentAPI.getTransactionHistory();
      
      if (response.success && response.data) {
        setTransactions(response.data);
      } else {
        setError(response.error || 'Failed to fetch transaction history');
      }
    } catch (err) {
      setError('An error occurred while fetching transaction history');
      console.error('Transaction history error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'topup':
        return <FontAwesomeIcon icon={faPlusCircle} className="text-success" />;
      case 'withdraw':
        return <FontAwesomeIcon icon={faMinusCircle} className="text-warning" />;
      case 'transfer_received':
      case 'transfer_sent':
        return <FontAwesomeIcon icon={faExchangeAlt} className="text-info" />;
      case 'qr_payment':
        return <FontAwesomeIcon icon={faQrcode} className="text-primary" />;
      default:
        return <FontAwesomeIcon icon={faInfoCircle} className="text-secondary" />;
    }
  };

  const getAmountDisplay = (transaction: Transaction) => {
    const amount = formatCurrency(transaction.amount);
    
    switch (transaction.type) {
      case 'topup':
        return <span className="text-success">+{amount}</span>;
      case 'withdraw':
        return <span className="text-warning">-{amount}</span>;
      case 'transfer_received':
      case 'transfer_sent':
        return <span className="text-info">{(!amount.startsWith("-")) ? "+" : ""}{amount}</span>;
      case 'qr_payment':
        return <span className="text-primary">{(!amount.startsWith("-")) ? "+" : ""}{amount}</span>;
      default:
        return <span>{amount}</span>;
    }
  };

  return (
    <Layout>
      <Container>
        <Row>
          <Col xs={12}>
            <h1 className="mb-4">
              <FontAwesomeIcon icon={faHistory} className="me-2" />
              Transaction History
            </h1>
          </Col>
        </Row>

        <Row>
          <Col xs={12}>
            <Card>
              <Card.Header>
                <h5 className="mb-0">Recent Transactions</h5>
              </Card.Header>
              <Card.Body>
                {error && (
                  <Alert variant="danger">
                    <FontAwesomeIcon icon={faInfoCircle} className="me-2" />
                    {error}
                  </Alert>
                )}

                {isLoading ? (
                  <LoadingSpinner
                    text="Loading transaction history..."
                    fullScreen={false}
                    className='py-4'
                  />
                ) : transactions.length === 0 ? (
                  <div className="text-center py-4">
                    <FontAwesomeIcon icon={faHistory} size="3x" className="text-muted mb-3" />
                    <h5 className="text-muted">No Transactions Yet</h5>
                    <p className="text-muted">
                      Your transaction history will appear here once you start using the payment system.
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <Table striped hover>
                      <thead>
                        <tr>
                          <th>Type</th>
                          <th>Amount</th>
                          <th>Description</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((transaction) => (
                          <tr key={transaction.id}>
                            <td>
                              <div className="d-flex align-items-center">
                                {getTransactionIcon(transaction.type)}
                                <span className="ms-2 text-capitalize">
                                  {transaction.type.replace('_', ' ')}
                                </span>
                              </div>
                            </td>
                            <td className="fw-bold">
                              {getAmountDisplay(transaction)}
                            </td>
                            <td>
                              {transaction.description || 
                                (transaction.type === 'transfer_sent' && transaction.recipient 
                                  ? `Transfer to ${transaction.recipient}`
                                  : `${transaction.type} transaction`
                                ) ||
                                (transaction.type === 'transfer_received' && transaction.recipient 
                                  ? `Transfer from ${transaction.recipient}`
                                  : `${transaction.type} transaction`
                                )
                              }
                            </td>
                            <td className="text-muted">
                              {formatDate(transaction.timestamp)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                    <div className="text-center text-muted py-1">
                      <BackToDashboardButton />
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default History;
