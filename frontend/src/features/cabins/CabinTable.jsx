import Spinner from "@/components/ui/feedback/Spinner";
import CabinRow from "@/features/cabins/CabinRow";
import { useCabins } from "@/features/cabins/useCabins";
import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";
import { useSearchParams } from "react-router-dom";
import Empty from "@/components/ui/data-display/Empty";

function CabinTable() {
  const { isLoading, cabins } = useCabins();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!cabins.length) return <Empty resourceName="cabins" />;

  // NOTE: Discount filter has been removed as it's not in your data model.
  // The user-facing filter component is now in `CabinTableOperations.jsx`.

  // SORTING
  const sortBy = searchParams.get("sortBy") || "name-asc"; // Default sort by name
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;

  // CORRECTED: This now sorts both numbers and text correctly
  const sortedCabins = cabins.sort((a, b) => {
    if (typeof a[field] === "string") {
      return a[field].localeCompare(b[field]) * modifier;
    }
    return (a[field] - b[field]) * modifier;
  });

  return (
    <Menus>
      {/* CORRECTED: Removed the 'Discount' column from the grid definition */}
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Cabin</div>
          <div>Capacity</div>
          <div>Price</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={sortedCabins}
          render={(cabin) => <CabinRow cabin={cabin} key={cabin._id} />}
        />
      </Table>
    </Menus>
  );
}

export default CabinTable;
