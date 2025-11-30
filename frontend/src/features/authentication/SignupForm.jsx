import { useForm } from "react-hook-form";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Select from "@/components/ui/form/Select"; // 👈 1. Import the Select component
import { useSignup } from "@/features/authentication/useSignup";

function SignupForm({ isAdmin = false }) {
  // 👈 2. Accept the isAdmin prop
  const { signup, isLoading } = useSignup();
  const { register, formState, handleSubmit, reset } = useForm();
  const { errors } = formState;

  // 👇 3. The role is now included in the submitted data
  function onSubmit({ name, email, password, role }) {
    // Admins will call a different service function than regular signup
    signup({ name, email, password, role }, { onSettled: () => reset() });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Full name" error={errors?.name?.message}>
        {/* ...name input... */}
      </FormRow>

      <FormRow label="Email address" error={errors?.email?.message}>
        {/* ...email input... */}
      </FormRow>

      <FormRow
        label="Password (min 8 characters)"
        error={errors?.password?.message}
      >
        {/* ...password input... */}
      </FormRow>

      <FormRow label="Repeat password" error={errors?.passwordConfirm?.message}>
        {/* ...password confirm input... */}
      </FormRow>

      {/* 👇 4. Conditionally render the role selector */}
      {isAdmin && (
        <FormRow label="Role" error={errors?.role?.message}>
          <Select
            id="role"
            disabled={isLoading}
            options={[
              { value: "user", label: "User" },
              { value: "admin", label: "Admin" },
            ]}
            {...register("role", { required: "This field is required" })}
          />
        </FormRow>
      )}

      <FormRow>
        <Button
          variation="secondary"
          type="reset"
          disabled={isLoading}
          onClick={reset}
        >
          Cancel
        </Button>
        <Button disabled={isLoading}>
          {isAdmin ? "Create new user" : "Create new account"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
