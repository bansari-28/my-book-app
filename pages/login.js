import React, { useState } from "react";
import { useRouter } from "next/router";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { authenticateUser } from "../lib/authenticate";

export default function Login() {
  const router = useRouter();
  const [warning, setWarning] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const user = e.target.userName.value;
    const password = e.target.password.value;

    try {
      await authenticateUser(user, password);
      router.push("/");
    } catch (err) {
      setWarning("Invalid username or password.");
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <Card style={{ width: "50%", padding: "40px", backgroundColor: "#f8f9fa", borderRadius: "12px" }}>
        <h1 className="text-center mb-3" style={{ color: "#3498db" }}>
          Login
        </h1>
        <p className="text-center mb-4" style={{ fontSize: "1.1rem" }}>
          Enter your login information below:
        </p>

        {warning && <Alert variant="danger">{warning}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>User:</Form.Label>
            <Form.Control name="userName" type="text" placeholder="Enter username" required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password:</Form.Label>
            <Form.Control name="password" type="password" placeholder="Enter password" required />
          </Form.Group>

          <div className="text-start">
            <Button type="submit" variant="primary">
              Login
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
