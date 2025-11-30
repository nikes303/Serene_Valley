import styled from "styled-components";
import { formatCurrency } from "@/utils/helpers";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";

import CreateCabinForm from "@/features/cabins/CreateCabinForm";
import { useDeleteCabin } from "@/features/cabins/useDeleteCabin";
import { useCreateCabin } from "@/features/cabins/useCreateCabin";
import Modal from "@/components/ui/overlays/Modal";
import ConfirmDelete from "@/components/ui/overlays/ConfirmDelete";
import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

function CabinRow({ cabin }) {
  const { isDeleting, deleteCabin } = useDeleteCabin();
  const { isCreating, createCabin } = useCreateCabin();

  const {
    _id: cabinId,
    name,
    capacity,
    pricePerNight,
    images,
    description,
  } = cabin;

  // Function to duplicate a cabin
  function handleDuplicate() {
    createCabin({
      name: `Copy of ${name}`,
      capacity,
      pricePerNight,
      description,
      images,
    });
  }

  return (
    <Table.Row>
      <Img src={images?.[0]} />
      <Cabin>{name}</Cabin>
      <div>Fits up to {capacity} guests</div>
      <Price>{formatCurrency(pricePerNight)}</Price>
      {/* Placeholder for discount, as it's not in your MERN model yet */}
      <span>&mdash;</span>

      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={cabinId} />
            <Menus.List id={cabinId}>
              <Menus.Button
                icon={<HiSquare2Stack />}
                onClick={handleDuplicate}
                disabled={isCreating}
              >
                Duplicate
              </Menus.Button>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>

            <Modal.Window name="edit">
              <CreateCabinForm cabinToEdit={cabin} />
            </Modal.Window>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="cabin"
                disabled={isDeleting}
                onConfirm={() => deleteCabin(cabinId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default CabinRow;
