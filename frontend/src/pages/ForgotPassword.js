import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from 'react-query';
import { apiBaseUrl } from '../libs/constants';
import { Link } from 'react-router-dom';
import { Row, Col, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { toast } from 'react-hot-toast';

const ForgotPassword = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const ForgotPasswordSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(ForgotPasswordSchema) });

  const forgotPasswordMutation = useMutation(
    async (data) => {
      const response = await fetch(apiBaseUrl + "auth/forgot-password", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to send reset email");
      }

      return await response.json();
    },
    {
      onSuccess: (data) => {
        setShowSuccess(true);
        toast.success("Password reset link has been sent to your email!");
        reset();
      },
      onError: (error) => {
        toast.error(error.message || "Failed to send reset email. Please try again.");
      },
    }
  );

  return (
    <div>
      <Row>
        <Col md={{ span: 6, offset: 3 }}>
          <Card className="mt-5 shadow-sm">
            <Card.Body className="p-4">
              <Card.Title className="text-center mb-4 fw-bold">
                Forgot Password
              </Card.Title>

              {showSuccess && (
                <Alert
                  variant="success"
                  dismissible
                  onClose={() => setShowSuccess(false)}
                  className="mb-3"
                >
                  <Alert.Heading>Check Your Email!</Alert.Heading>
                  <p className="mb-0">
                    We've sent a password reset link to your email address.
                    Please check your inbox and follow the instructions.
                  </p>
                </Alert>
              )}

              <Form onSubmit={handleSubmit((data) => forgotPasswordMutation.mutate(data))}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your registered email"
                    {...register("email")}
                    disabled={forgotPasswordMutation.isLoading}
                  />
                  {errors.email && (
                    <Form.Text className="text-danger">
                      {errors.email.message}
                    </Form.Text>
                  )}
                  <Form.Text className="text-muted">
                    Enter the email address associated with your account
                  </Form.Text>
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={forgotPasswordMutation.isLoading}
                  >
                    {forgotPasswordMutation.isLoading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Sending...
                      </>
                    ) : (
                      "Send Reset Link"
                    )}
                  </Button>
                </div>

                <div className="text-center mt-3">
                  <Link to="/" className="text-decoration-none">
                    ← Back to Login
                  </Link>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ForgotPassword;