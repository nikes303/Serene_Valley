// src/pages/Login.jsx - TEST LOGINFORM ONLY
import React from "react";
import styled from "styled-components";
import LoginForm from "@/features/authentication/LoginForm";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: #f3f4f6;
`;

export default function Login() {
  return (
    <LoginLayout>
      <h1>Testing LoginForm Only</h1>
      <LoginForm />
    </LoginLayout>
  );
}
