import { useForm } from "react-hook-form";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import FormRowVertical from "@/components/ui/form/FormRowVertical";
import Input from "@/components/ui/form/Input";
import Textarea from "@/components/ui/form/Textarea";
import { useCreateMessage } from "@/features/notifications/user/useCreateMessage";
import { useUser } from "@/features/authentication/useUser";

function ContactForm() {
  const { user } = useUser();
  const { createMessage, isCreating } = useCreateMessage();
  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });
  const { errors } = formState;

  function onSubmit(data) {
    createMessage(data, {
      onSuccess: () => reset(),
    });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRowVertical label="Your Name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isCreating}
          {...register("name", { required: "This field is required" })}
        />
      </FormRowVertical>
      <FormRowVertical label="Email Address" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isCreating}
          {...register("email", { required: "This field is required" })}
        />
      </FormRowVertical>
      <FormRowVertical label="Message" error={errors?.message?.message}>
        <Textarea
          id="message"
          disabled={isCreating}
          {...register("message", { required: "This field is required" })}
        />
      </FormRowVertical>
      <FormRowVertical>
        <Button disabled={isCreating}>Send Message</Button>
      </FormRowVertical>
    </Form>
  );
}

export default ContactForm;
