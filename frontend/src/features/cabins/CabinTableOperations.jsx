import SortBy from "@/components/ui/controls/SortBy";
import TableOperations from "@/components/ui/layout/TableOperations";

function CabinTableOperations() {
  return (
    <TableOperations>
      {/* Filter component has been removed as there is no discount field */}
      <SortBy
        options={[
          { value: "name-asc", label: "Sort by name (A-Z)" },
          { value: "name-desc", label: "Sort by name (Z-A)" },
          { value: "pricePerNight-asc", label: "Sort by price (low first)" },
          { value: "pricePerNight-desc", label: "Sort by price (high first)" },
          { value: "capacity-asc", label: "Sort by capacity (low first)" },
          { value: "capacity-desc", label: "Sort by capacity (high first)" },
        ]}
      />
    </TableOperations>
  );
}

export default CabinTableOperations;
