import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { ErrorBoundary } from "react-error-boundary";
import { useEffect } from "react";
import { DarkModeProvider } from "@/contexts/DarkModeContext";
import GlobalStyles from "@/styles/GlobalStyles";

import UserLayout from "@/components/layout/UserLayout";
import AdminLayout from "@/components/layout/AdminLayout";
import ProtectedRoute from "@/router/ProtectedRoute";
import AdminRoute from "@/router/AdminRoute";
import Notifications from "@/pages/user/Notifications";
import ErrorFallback from "@/components/ui/feedback/ErrorFallback";
import Account from "@/pages/Account";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import PageNotFound from "@/pages/PageNotFound";
import UserDashboard from "@/pages/user/UserDashboard";
import BrowseCabins from "@/pages/user/BrowseCabins";
import Reservations from "@/pages/user/Reservations";
import Wishlist from "@/pages/user/Wishlist";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminBookings from "@/pages/admin/AdminBookings";
import AdminCabins from "@/pages/admin/AdminCabins";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminMessages from "@/pages/admin/AdminNotifications";
import AdminBooking from "@/pages/admin/AdminBooking";
import AdminCheckin from "@/pages/admin/AdminCheckin";
import CabinDetailPage from "@/pages/user/CabinDetailPage";
// FIXED: Better QueryClient configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      retry: (failureCount, error) => {
        // Don't retry on 401 (unauthorized) or 403 (forbidden)
        if (
          error?.response?.status === 401 ||
          error?.response?.status === 403
        ) {
          return false;
        }
        return failureCount < 2;
      },
    },
  },
});

function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("light-mode");
    root.classList.remove("dark-mode");
  }, []);

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.replace("/")}
    >
      <DarkModeProvider>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false} />
          <GlobalStyles />
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected User Routes */}
              <Route
                path="/*" // Changed to catch all user routes
                element={
                  <ProtectedRoute>
                    <UserLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate replace to="dashboard" />} />
                <Route path="dashboard" element={<UserDashboard />} />
                <Route path="cabins" element={<BrowseCabins />} />
                <Route path="reservations" element={<Reservations />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="cabins/:cabinId" element={<CabinDetailPage />} />
                <Route path="account" element={<Account />} />
              </Route>

              {/* Protected Admin Routes */}
              <Route
                path="/admin/*"
                element={
                  <AdminRoute>
                    <AdminLayout />
                  </AdminRoute>
                }
              >
                <Route index element={<Navigate replace to="dashboard" />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="bookings/:bookingId" element={<AdminBooking />} />
                <Route path="checkin/:bookingId" element={<AdminCheckin />} />
                <Route path="cabins" element={<AdminCabins />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="notifications" element={<AdminMessages />} />
              </Route>

              {/* Root redirect - FIXED: More specific handling */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* 404 Page */}
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </BrowserRouter>
          <Toaster
            position="top-center"
            gutter={12}
            containerStyle={{ margin: "8px" }}
            toastOptions={{
              success: { duration: 3000 },
              error: { duration: 5000 },
              style: {
                fontSize: "16px",
                maxWidth: "500px",
                padding: "16px 24px",
                backgroundColor: "var(--color-card-bg)",
                color: "var(--color-text)",
              },
            }}
          />
        </QueryClientProvider>
      </DarkModeProvider>
    </ErrorBoundary>
  );
}

export default App;
