import React, { useEffect, useState } from 'react';
import { Card, Container, Row, Col, Table } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { BackToDashboardButton } from '../components/BackToDashboard';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';
import type { Transaction } from '../types';

const TransactionDetails: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formatCurrency } = useCurrencyFormatter();
  const [transaction, setTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    // Get transaction from location state
    const state = location.state as { transaction?: Transaction } | null;
    console.log('TransactionDetails - location state:', state);
    console.log('TransactionDetails - transaction:', state?.transaction);
    if (state?.transaction) {
      setTransaction(state.transaction);
    } else {
      // If no transaction data, redirect to history
      navigate('/history');
    }
  }, [location, navigate]);

  if (!transaction) {
    return null;
  }

  const getTransactionTitle = (type: string) => {
    switch (type) {
      case 'topup':
        return 'Top-Up Successful';
      case 'withdraw':
        return 'Withdrawal Successful';
      case 'transfer_received':
        return 'Transfer Received';
      case 'transfer_sent':
        return 'Transfer Sent';
      case 'qr_payment':
        return 'QR Payment Successful';
      default:
        return 'Transaction Successful';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getAmountColor = (type: string) => {
    switch (type) {
      case 'topup':
      case 'transfer_received':
        return 'text-success';
      case 'withdraw':
      case 'transfer_sent':
        return 'text-danger';
      case 'qr_payment':
        return 'text-primary';
      default:
        return 'text-dark';
    }
  };

  const getAmountPrefix = (type: string) => {
    switch (type) {
      case 'topup':
      case 'transfer_received':
        return '+';
      case 'withdraw':
      case 'transfer_sent':
        return '-';
      default:
        return '';
    }
  };

  return (
    <Layout>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow">
              <Card.Body className="text-center py-5">
                <div className="mb-4">
                  <FontAwesomeIcon 
                    icon={faCheckCircle} 
                    className="text-success mb-3" 
                    size="4x"
                  />
                  <h2 className="mb-0">{getTransactionTitle(transaction.type)}</h2>
                </div>

                {/* <div className="mb-4">
                  {getTransactionIcon(transaction.type)}
                </div> */}

                <div className="mb-4">
                  <h1 className={`display-4 fw-bold mb-0 ${getAmountColor(transaction.type)}`}>
                    {getAmountPrefix(transaction.type)}{formatCurrency(transaction.amount)}
                  </h1>
                </div>

                <Card className="bg-light mb-4">
                  <Card.Body>
                    <h5 className="mb-3">Transaction Details</h5>
                    <Table borderless className="mb-0">
                      <tbody>
                        <tr>
                          {/* <td className="text-muted text-start">Transaction ID:</td>
                          <td className="text-end fw-bold font-monospace">
                            {transaction.id}
                          </td> */}
                        </tr>
                        <tr>
                          <td className="text-muted text-start">Type:</td>
                          <td className="text-end fw-bold text-capitalize">
                            {transaction.type?.replace('_', ' ') || 'N/A'}
                          </td>
                        </tr>
                        <tr>
                          <td className="text-muted text-start">Amount:</td>
                          <td className={`text-end fw-bold ${getAmountColor(transaction.type)}`}>
                            {getAmountPrefix(transaction.type)}{formatCurrency(transaction.amount)}
                          </td>
                        </tr>
                        {transaction.recipient && (
                          <tr>
                            <td className="text-muted text-start">
                              {transaction.type === 'transfer_sent' ? 'Recipient:' : 'Sender:'}
                            </td>
                            <td className="text-end fw-bold">
                              {transaction.recipient}
                            </td>
                          </tr>
                        )}
                        {transaction.description && (
                          <tr>
                            <td className="text-muted text-start">Description:</td>
                            <td className="text-end">
                              {transaction.description}
                            </td>
                          </tr>
                        )}
                        <tr>
                          <td className="text-muted text-start">Date & Time:</td>
                          <td className="text-end">
                            {formatDate(transaction.timestamp)}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>

                <div className="d-grid gap-2">
                  <BackToDashboardButton />
                  <button 
                    className="btn btn-outline-secondary"
                    onClick={() => navigate('/history')}
                  >
                    View All Transactions
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default TransactionDetails;
