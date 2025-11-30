import styled from "styled-components";
import { useRecentStays } from "@/features/analytics/admin/useRecentStays";
import { useRecentBookings } from "@/features/analytics/admin/useRecentBookings";
import Spinner from "@/components/ui/feedback/Spinner";
import Stats from "@/features/analytics/admin/Stats";
import { useCabins } from "@/features/cabins/useCabins";
import SalesChart from "@/features/analytics/admin/SalesChart";
import DurationChart from "@/features/analytics/admin/DurationChart";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
  const { bookings, isLoading: isLoading1 } = useRecentBookings();
  const { confirmedStays, isLoading: isLoading2, numDays } = useRecentStays();
  const { cabins, isLoading: isLoading3 } = useCabins();

  if (isLoading1 || isLoading2 || isLoading3) return <Spinner />;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins.length}
      />

      <DurationChart confirmedStays={confirmedStays} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
