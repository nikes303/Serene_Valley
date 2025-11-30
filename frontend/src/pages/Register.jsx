import styled from "styled-components";
import Logo from "@/components/ui/Logo";
import Heading from "@/components/ui/data-display/Heading";
import SignupForm from "@/features/authentication/SignupForm";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/features/authentication/useUser";
import Spinner from "@/components/ui/feedback/Spinner";

const RegisterLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50);
`;

function Register() {
  const navigate = useNavigate();
  const { data: user, isLoading, error } = useUser(); // ← Fixed destructuring

  useEffect(() => {
    if (user && !isLoading) {
      if (user.role === "admin") navigate("/admin/dashboard");
      else navigate("/dashboard");
    }
  }, [user, isLoading, navigate]);

  if (isLoading) return <Spinner />;

  // Clear token if there's an error
  if (error) {
    localStorage.removeItem("token");
  }

  return (
    <RegisterLayout>
      <Logo />
      <Heading as="h4">Create your account</Heading> {/* Fixed heading */}
      <SignupForm />
    </RegisterLayout>
  );
}

export default Register;
