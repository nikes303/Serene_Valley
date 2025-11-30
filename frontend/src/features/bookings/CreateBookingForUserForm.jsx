import { useForm, Controller } from "react-hook-form";
import { differenceInDays } from "date-fns";

import { useCabins } from "@/features/cabins/useCabins";
import { useCreateBookingForUser } from "./useCreateBookingForUser"; // We will create this next
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Input from "@/components/ui/form/Input";
import Select from "@/components/ui/form/Select";
import Button from "@/components/ui/form/Button";
import Spinner from "@/components/ui/feedback/Spinner";
import CustomDatePicker from "@/components/ui/DatePicker";
import { formatCurrency } from "@/utils/helpers";

function CreateBookingForUserForm({ onCloseModal }) {
  const { cabins, isLoading: isLoadingCabins } = useCabins();
  const { createBookingForUser, isCreating } = useCreateBookingForUser();

  const { register, handleSubmit, reset, formState, control, watch } =
    useForm();
  const { errors } = formState;

  const cabinId = watch("cabinId");
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  const selectedCabin = cabins?.find((cabin) => cabin._id === cabinId);
  const numNights =
    startDate && endDate
      ? differenceInDays(new Date(endDate), new Date(startDate))
      : 0;
  const totalPrice =
    numNights > 0 && selectedCabin
      ? numNights * selectedCabin.pricePerNight
      : 0;

  function onSubmit(data) {
    const bookingData = {
      ...data, // This now includes guestsCount
      numNights,
      totalPrice,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
    };
    createBookingForUser(bookingData, {
      onSuccess: () => {
        reset();
        onCloseModal?.();
      },
    });
  }

  if (isLoadingCabins) return <Spinner />;

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Guest Name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isCreating}
          {...register("name", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="Guest Email" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isCreating}
          {...register("email", {
            required: "This field is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please provide a valid email address",
            },
          })}
        />
      </FormRow>

      <FormRow label="Select Cabin" error={errors?.cabinId?.message}>
        <Controller
          name="cabinId"
          control={control}
          rules={{ required: "This field is required" }}
          render={({ field }) => (
            <Select
              id="cabinId"
              disabled={isCreating}
              options={[
                { value: "", label: "Select a cabin..." },
                ...cabins.map((cabin) => ({
                  value: cabin._id,
                  label: `${cabin.name} (Capacity: ${cabin.capacity})`,
                })),
              ]}
              onChange={field.onChange}
              value={field.value}
              ref={field.ref}
            />
          )}
        />
      </FormRow>

      {/* 👇 ADD THIS FormRow for Number of Guests */}
      <FormRow label="Number of guests" error={errors?.guestsCount?.message}>
        <Input
          type="number"
          id="guestsCount"
          disabled={isCreating}
          {...register("guestsCount", {
            required: "This field is required",
            min: { value: 1, message: "Must be at least 1 guest" },
            max: {
              value: selectedCabin?.capacity || 100, // Use selected cabin capacity
              message: `Cannot exceed cabin capacity of ${
                selectedCabin?.capacity || "unknown"
              }`,
            },
          })}
        />
      </FormRow>

      <FormRow label="Start Date" error={errors?.startDate?.message}>
        <Controller
          control={control}
          name="startDate"
          rules={{ required: "Start date is required" }}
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

      <FormRow label="End Date" error={errors?.endDate?.message}>
        <Controller
          control={control}
          name="endDate"
          rules={{ required: "End date is required" }}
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

      {totalPrice > 0 && (
        <p
          style={{ textAlign: "right", marginTop: "1rem", fontSize: "1.4rem" }}
        >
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

export default CreateBookingForUserForm;
