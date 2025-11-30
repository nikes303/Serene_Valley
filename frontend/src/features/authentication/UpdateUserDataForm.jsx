// src/features/authentication/UpdateUserDataForm.jsx - FIXED
import { useState, useEffect } from "react";
import Button from "@/components/ui/form/Button";
import FileInput from "@/components/ui/form/FileInput";
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Input from "@/components/ui/form/Input";
import { useUser } from "@/features/authentication/useUser";
import { useUpdateUser } from "@/features/authentication/useUpdateUser";
import Spinner from "@/components/ui/feedback/Spinner";

function UpdateUserDataForm() {
  const { data: user, isLoading, error } = useUser();
  const { updateUser, isUpdating } = useUpdateUser();

  const [name, setName] = useState("");
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [profilePicName, setProfilePicName] = useState("");

  // Initialize form when user data loads
  useEffect(() => {
    if (user) {
      setName(user.name || "");
    }
  }, [user]);

  // In your UpdateUserDataForm.jsx - Update handleSubmit
  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;

    const updateData = {
      name: name.trim(),
    };

    // Include the actual file if one was selected
    if (profilePicFile) {
      updateData.profilePic = profilePicFile; // Send the File object
    }

    updateUser(updateData, {
      onSuccess: () => {
        setProfilePicFile(null);
        setProfilePicName("");
        const fileInput = document.getElementById("profilePic");
        if (fileInput) fileInput.value = "";
      },
    });
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (file) {
      setProfilePicFile(file);
      setProfilePicName(file.name);
    } else {
      setProfilePicFile(null);
      setProfilePicName("");
    }
  }

  function handleCancel() {
    setName(user?.name || "");
    setProfilePicFile(null);
    setProfilePicName("");
    const fileInput = document.getElementById("profilePic");
    if (fileInput) fileInput.value = "";
  }

  if (isLoading) return <Spinner />;
  if (error || !user) return <div>Error loading user data</div>;

  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label="Email address">
        <Input value={user.email} disabled />
      </FormRow>

      <FormRow label="Full name">
        <Input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          id="name"
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow label="Profile image">
        <FileInput
          id="profilePic"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isUpdating}
        />
        {profilePicName && (
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--color-grey-600)",
              marginTop: "0.5rem",
            }}
          >
            Selected: {profilePicName}
          </p>
        )}
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          variation="secondary"
          disabled={isUpdating}
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button disabled={isUpdating}>Update account</Button>
      </FormRow>
    </Form>
  );
}

export default UpdateUserDataForm;
