import Filter from "@/components/ui/controls/Filter";

function ReservationsFilter() {
  return (
    <Filter
      filterField="status"
      options={[
        { value: "all", label: "All" },
        { value: "verified", label: "Upcoming" },
        { value: "checked-out", label: "Past" },
        { value: "pending", label: "Pending" },
      ]}
    />
  );
}

export default ReservationsFilter;
