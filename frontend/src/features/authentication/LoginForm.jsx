import { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import Input from "@/components/ui/form/Input";
import FormRowVertical from "@/components/ui/form/FormRowVertical";
import { useLogin } from "@/features/authentication/useLogin";
import SpinnerMini from "@/components/ui/feedback/SpinnerMini";

const StyledLink = styled.div`
  text-align: center;
  font-size: 1.4rem;

  & a {
    color: var(--color-brand-600);
    text-decoration: none;
    font-weight: 500;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading } = useLogin();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;

    // Just call login without any callbacks
    login(
      { email, password },
      {
        onSettled: ()s => {
          setEmail("");
          setPassword("");
        },
      }
    );
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRowVertical label="Email address">
        <Input
          type="email"
          id="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>

      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button size="large" disabled={isLoading}>
          {!isLoading ? "Log in" : <SpinnerMini />}
        </Button>
      </FormRowVertical>

      <StyledLink>
        Don't have an account? <Link to="/register">Create one!</Link>
      </StyledLink>
    </Form>
  );
}
