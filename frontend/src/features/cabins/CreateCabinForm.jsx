import { useForm, Controller } from "react-hook-form";
import { differenceInDays } from "date-fns";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Textarea from "@/components/ui/form/Textarea";
import Input from "@/components/ui/form/Input"; // 👈 Import Input
import CustomDatePicker from "@/components/ui/DatePicker";
import { useCreateBooking } from "@/features/bookings/useCreateBooking";
import { formatCurrency } from "@/utils/helpers";

function CreateBookingForm({ cabinToBook, onCloseModal }) {
  const { _id: cabinId, pricePerNight, capacity } = cabinToBook;
  const { createBooking, isCreating } = useCreateBooking();
  const { register, handleSubmit, reset, formState, control, watch } =
    useForm();
  const { errors } = formState;

  const startDate = watch("startDate");
  const endDate = watch("endDate");
  const numNights =
    startDate && endDate
      ? differenceInDays(new Date(endDate), new Date(startDate))
      : 0;
  const totalPrice = numNights > 0 ? numNights * pricePerNight : 0;

  function onSubmit(data) {
    const bookingData = {
      ...data,
      cabinId,
      numNights,
      totalPrice,
      status: "pending",
    };
    createBooking(bookingData, {
      onSuccess: () => {
        reset();
        onCloseModal?.(); // Close modal on success
      },
    });
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Start Date">
        <Controller
          control={control}
          name="startDate"
          render={({ field }) => (
            <CustomDatePicker
              id="startDate"
              selected={field.value}
              onChange={field.onChange}
              minDate={new Date()}
            />
          )}
        />
      </FormRow>
      <FormRow label="End Date">
        <Controller
          control={control}
          name="endDate"
          render={({ field }) => (
            <CustomDatePicker
              id="endDate"
              selected={field.value}
              onChange={field.onChange}
              minDate={startDate || new Date()}
            />
          )}
        />
      </FormRow>

      <FormRow label="Number of guests" error={errors?.guestsCount?.message}>
        <Input
          type="number"
          id="guestsCount"
          disabled={isCreating}
          {...register("guestsCount", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Number of guests must be at least 1",
            },
            max: {
              value: capacity,
              message: `This cabin can only accommodate up to ${capacity} guests`,
            },
          })}
        />
      </FormRow>

      <FormRow label="Notes / Special Requests">
        <Textarea id="note" disabled={isCreating} {...register("note")} />
      </FormRow>

      {totalPrice > 0 && (
        <p>
          Total Price: {formatCurrency(totalPrice)} for {numNights} nights
        </p>
      )}

      <FormRow>
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isCreating || numNights <= 0}>
          Create new booking
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateBookingForm;
