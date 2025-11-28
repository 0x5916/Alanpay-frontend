import React, { memo } from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faPlusCircle,
  faMinusCircle,
  faExchangeAlt,
  faHistory,
  faQrcode,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import Layout from '../components/Layout';
import { BalanceCard } from '../components/BalanceCard';
import { ROUTES } from '../constants';

interface CardLinkProps {
  to: string;
  icon: IconDefinition;
  title: string;
  text: string;
}

const CardLink: React.FC<CardLinkProps> = memo(({ to, icon, title, text }) => (
  <Col md={6} lg={3} className="mb-3">
    <Link to={to} className="text-decoration-none">
      <Card className="h-100 hover-card">
        <Card.Body className="text-center">
          <FontAwesomeIcon icon={icon} size="3x" className="mb-3" />
          <Card.Title as="h5">{title}</Card.Title>
          <Card.Text className="text-muted">{text}</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  </Col>
));

CardLink.displayName = 'CardLink';

const quickActions = [
  {
    to: ROUTES.QRCODE,
    icon: faQrcode,
    title: "Generate QR Code",
    text: "Create a QR code for payment requests"
  },
  {
    to: ROUTES.QUICKPAY,
    icon: faQrcode,
    title: "Quick Pay",
    text: "Create a QR code for payment sending"
  },
  {
    to: ROUTES.TOPUP,
    icon: faPlusCircle,
    title: "Top Up",
    text: "Add money to your account"
  },
  {
    to: ROUTES.WITHDRAW,
    icon: faMinusCircle,
    title: "Withdraw",
    text: "Withdraw money from your account"
  },
  {
    to: ROUTES.TRANSFER,
    icon: faExchangeAlt,
    title: "Transfer",
    text: "Send money to another user"
  },
  {
    to: ROUTES.HISTORY,
    icon: faHistory,
    title: "History",
    text: "View your transaction history"
  },
] as const;

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <Container>
        <Row>
          <Col xs={12}>
            <h1 className="mb-4">
              <FontAwesomeIcon icon={faTachometerAlt} className="me-2" />
              Dashboard
            </h1>
          </Col>
        </Row>

        {/* Balance Card */}
        <Row className="mb-4">
          <Col md={6} lg={4}>
            <BalanceCard />
          </Col>
        </Row>

        {/* Quick Actions */}
        <Row className="mb-3">
          <Col xs={12}>
            <h3 className="mb-3">Quick Actions</h3>
          </Col>

          {quickActions.map((action) => (
            <CardLink
              key={action.to}
              to={action.to}
              icon={action.icon}
              title={action.title}
              text={action.text}
            />
          ))}
        </Row>
      </Container>
    </Layout>
  );
};

export default Dashboard;
