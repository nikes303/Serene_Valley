import styled from "styled-components";
import { useCabins } from "./useCabins";
import Spinner from "@/components/ui/feedback/Spinner";
import Empty from "@/components/ui/data-display/Empty";
import { useSearchParams } from "react-router-dom";
import CabinListItem from "./CabinListItem";

const StyledCabinList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

function CabinList() {
  const { cabins, isLoading } = useCabins();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!cabins || cabins.length === 0) {
    return <Empty resourceName="cabins" />;
  }

  // Client-side filtering logic
  const filterValue = searchParams.get("capacity") || "all";
  let filteredCabins;
  if (filterValue === "all") filteredCabins = cabins;
  if (filterValue === "small")
    filteredCabins = cabins.filter((cabin) => cabin.capacity <= 2);
  if (filterValue === "medium")
    filteredCabins = cabins.filter(
      (cabin) => cabin.capacity >= 3 && cabin.capacity <= 5
    );
  if (filterValue === "large")
    filteredCabins = cabins.filter((cabin) => cabin.capacity >= 6);

  return (
    <StyledCabinList>
      {filteredCabins.map((cabin) => (
        <CabinListItem cabin={cabin} key={cabin._id} />
      ))}
    </StyledCabinList>
  );
}

export default CabinList;
