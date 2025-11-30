import { useForm } from "react-hook-form";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Input from "@/components/ui/form/Input";
import Textarea from "@/components/ui/form/Textarea";
import { useCreateBooking } from "@/features/bookings/useCreateBooking";

function CreateBookingForm({ cabinToBook, onCloseModal }) {
  const { createBooking, isCreating } = useCreateBooking();
  const { register, handleSubmit, reset, formState } = useForm();
  const { errors } = formState;

  function onSubmit(data) {
    const bookingData = {
      ...data,
      cabinId: cabinToBook._id,
      pets: false, // Add this since backend expects it
      guestsCount: parseInt(data.guestsCount), // Ensure it's a number
    };

    console.log("Creating booking with:", bookingData); // Debug

    createBooking(bookingData, {
      onSuccess: () => {
        reset();
        onCloseModal();
      },
      onError: (error) => {
        console.error("Booking error:", error.response?.data);
      },
    });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} type="modal">
      <FormRow label="Number of guests" error={errors?.guestsCount?.message}>
        <Input
          type="number"
          id="guestsCount"
          defaultValue={1}
          disabled={isCreating}
          {...register("guestsCount", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Must be at least 1 guest",
            },
            max: {
              value: cabinToBook.capacity,
              message: `Cannot exceed cabin capacity of ${cabinToBook.capacity}`,
            },
            valueAsNumber: true, // Convert to number
          })}
        />
        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--color-grey-600)",
            marginTop: "0.5rem",
          }}
        >
          Cabin capacity: {cabinToBook.capacity} guests
        </p>
      </FormRow>

      <FormRow label="Notes / Special Requests">
        <Textarea id="note" disabled={isCreating} {...register("note")} />
      </FormRow>

      <FormRow>
        <Button variation="secondary" type="reset" onClick={onCloseModal}>
          Cancel
        </Button>
        <Button disabled={isCreating}>Create new booking</Button>
      </FormRow>
    </Form>
  );
}

export default CreateBookingForm;
