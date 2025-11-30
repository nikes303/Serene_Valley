import Button from "@/components/ui/form/Button";
import Modal from "@/components/ui/overlays/Modal";
import SignupForm from "@/features/authentication/SignupForm";

function AddUser() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="user-form">
          <Button>Add new user</Button>
        </Modal.Open>
        <Modal.Window name="user-form">
          {/* We pass the isAdmin prop to show the role selector */}
          <SignupForm isAdmin={true} />
        </Modal.Window>
      </Modal>
    </div>
  );
}

export default AddUser;
