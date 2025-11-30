import Button from "@/components/ui/form/Button";
import Modal from "@/components/ui/overlays/Modal";
// We will create this form in the next step
import CreateBookingForUserForm from "./CreateBookingForUserForm";

function AddBooking() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="booking-form">
          <Button>Add new booking</Button>
        </Modal.Open>
        <Modal.Window name="booking-form">
          <CreateBookingForUserForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

export default AddBooking;
