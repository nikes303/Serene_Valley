// src/router/ProtectedRoute.jsx - UPDATED
import { useUser } from "@/features/authentication/useUser";
import { Navigate } from "react-router-dom";
import Spinner from "@/components/ui/feedback/Spinner";

export default function ProtectedRoute({ children }) {
  const { data: user, isLoading, error } = useUser();

  if (isLoading) return <Spinner />;
  if (error || !user) return <Navigate to="/login" replace />;

  return children;
}
