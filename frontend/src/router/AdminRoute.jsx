import { Navigate } from "react-router-dom";
import styled from "styled-components";
import { useUser } from "@/features/authentication/useUser";
import Spinner from "@/components/ui/feedback/Spinner";

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

function AdminRoute({ children }) {
  const { data: user, isLoading, error } = useUser(); // Fixed destructuring

  // Show spinner while loading
  if (isLoading) {
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );
  }

  // Redirect to login if not authenticated
  if (error || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to user dashboard if not admin
  if (user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  // Only render children if user is authenticated admin
  return children;
}

export default AdminRoute;
