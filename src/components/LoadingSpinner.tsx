import React, { memo } from 'react';
import { Spinner, Container, Row, Col } from 'react-bootstrap';

interface LoadingSpinnerProps {
  size?: 'sm';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = memo(({
  size,
  text = 'Loading...',
  fullScreen = false,
  className = '',
}) => {
  const content = (
    <div className={`text-center ${className}`}>
      <Spinner animation="border" role="status" size={size} className="mb-3">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
      {text && <p className="text-muted">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <Container>
        <Row className="justify-content-center min-vh-100 align-items-center">
          <Col xs="auto">
            {content}
          </Col>
        </Row>
      </Container>
    );
  }

  return content;
});

LoadingSpinner.displayName = 'LoadingSpinner';
