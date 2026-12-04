import React, { useState } from "react";
import {
  LoginPage,
  LoginCard,
  Brand,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
  Muted,
} from "../styles";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // TODO: Add frontend login behavior here.
  async function submit(event) {
    event.preventDefault();
    try {
      await api.post("/auth/login");
      const token = r.headers.authorization;
      if (token) {
        sessionStorage.setItem("pulseworks_token", token);
        api.defaults.headers.common.Authorization = token;
      }
    } catch (error) {
      console.log("error:", error);
    }
  }

  return (
    <LoginPage>
      <LoginCard>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <h2>Welcome back</h2>
        <Muted>Sign in to manage your workspace.</Muted>
        <Form onSubmit={submit}>
          <Field>
            Email
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field>
            Password
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Login</Button>
        </Form>
      </LoginCard>
    </LoginPage>
  );
}
