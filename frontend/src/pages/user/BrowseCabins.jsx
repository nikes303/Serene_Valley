import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import CabinList from "@/features/cabins/CabinList.jsx"; // 👈 CHANGE THIS
import CabinFilter from "@/features/cabins/CabinFilter";

function BrowseCabins() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Our Cabins</Heading>
        <CabinFilter />
      </Row>
      <CabinList /> {/* 👈 CHANGE THIS */}
    </>
  );
}

export default BrowseCabins;
