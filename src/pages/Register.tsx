import React, { useState, useCallback } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { Card, Form, Button, Container, Row, Col, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faUser, faLock } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import { StatusMessage } from '../components/StatusMessage';
import { ROUTES } from '../constants';
import { validatePassword, validatePasswordConfirmation, validateUsername } from '../utils';

const Register: React.FC = () => {
  const { user, register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already logged in
  if (user && !isLoading) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError('');
  }, [error]);

  const validateForm = useCallback((): string | null => {
    const usernameError = validateUsername(formData.username);
    if (usernameError) return usernameError;

    const passwordError = validatePassword(formData.password);
    if (passwordError) return passwordError;

    const confirmPasswordError = validatePasswordConfirmation(formData.password, formData.confirm_password);
    if (confirmPasswordError) return confirmPasswordError;

    return null;
  }, [formData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const success = await register(formData);
      if (success) {
        // Registration successful, redirect to login
        navigate(ROUTES.LOGIN, { 
          state: { message: 'Registration successful! Please log in.' }
        });
      } else {
        setError('Registration failed. Username might already be taken or server error occurred.');
      }
    } catch (err) {
      setError('An error occurred during registration. Please try again.');
      console.error('Registration error:', err);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, register, navigate]);

  return (
    <Layout>
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="shadow">
              <Card.Body>
                <div className="text-center mb-4">
                  <FontAwesomeIcon 
                    icon={faUserPlus} 
                    className="text-success mb-3" 
                    size="3x" 
                  />
                  <h2>Register</h2>
                  <p className="text-muted">Create your Payment System account</p>
                </div>

                {error && (
                  <StatusMessage
                    type="error"
                    message={error}
                    className="mb-3"
                  />
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUser} />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Choose a unique username"
                        required
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      Choose a unique username
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faLock} />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                    <Form.Text className="text-muted">
                      Must be at least 8 characters
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faLock} />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        name="confirm_password"
                        value={formData.confirm_password}
                        onChange={handleChange}
                        placeholder="Confirm your password"
                        required
                        disabled={isSubmitting}
                      />
                    </InputGroup>
                  </Form.Group>

                  <div className="d-grid">
                    <Button 
                      type="submit" 
                      variant="success" 
                      size="lg"
                      disabled={isSubmitting || isLoading}
                    >
                      <FontAwesomeIcon icon={faUserPlus} className="me-2" />
                      {isSubmitting ? 'Creating Account...' : 'Register'}
                    </Button>
                  </div>
                </Form>

                <div className="text-center mt-3">
                  <p className="mb-0">
                    Already have an account?{' '}
                    <Link to={ROUTES.LOGIN} className="text-decoration-none">
                      Login here
                    </Link>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default Register;
