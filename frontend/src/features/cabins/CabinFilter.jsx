import Filter from "@/components/ui/controls/Filter";
import TableOperations from "@/components/ui/layout/TableOperations";

function CabinFilter() {
  return (
    <TableOperations>
      <Filter
        filterField="capacity"
        options={[
          { value: "all", label: "All" },
          { value: "small", label: "Small (1-2 guests)" },
          { value: "medium", label: "Medium (3-5 guests)" },
          { value: "large", label: "Large (6+ guests)" },
        ]}
      />
    </TableOperations>
  );
}

export default CabinFilter;
