// In DateSelector.jsx - Add this import and form field
import { useForm } from "react-hook-form";
import { isPast, isSameDay, differenceInDays } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import styled from "styled-components";

import { useCreateBooking } from "../bookings/useCreateBooking";
import Button from "@/components/ui/form/Button";
import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Textarea from "@/components/ui/form/Textarea";
import Input from "@/components/ui/form/Input"; // ADD THIS IMPORT
import { formatCurrency } from "@/utils/helpers";

const StyledDateSelector = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 2rem;
`;

const PriceInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem 2.4rem;
  background-color: var(--color-grey-50);
  border-radius: var(--border-radius-md);
  font-size: 1.6rem;
`;

function DateSelector({ settings, cabin, bookedDates }) {
  const { createBooking, isCreating } = useCreateBooking();
  const { minNights = 1, maxNights = 30 } = settings ?? {};
  const { _id: cabinId, pricePerNight } = cabin;

  const { register, handleSubmit, reset, watch } = useForm();

  // Watch date fields to calculate price dynamically
  const startDate = watch("startDate");
  const endDate = watch("endDate");
  const numNights =
    startDate && endDate
      ? differenceInDays(new Date(endDate), new Date(startDate))
      : 0;
  const totalPrice = numNights > 0 ? numNights * pricePerNight : 0;

  function onSubmit(data) {
    if (!startDate || !endDate) return;

    // Convert dates to the start of the day and then to ISO strings
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    const bookingData = {
      cabinId,
      startDate: start.toISOString(),
      endDate: end.toISOString(),
      guestsCount: parseInt(data.guestsCount) || 1, // ADD THIS - ensure it's a number
      note: data.note || "",
    };

    createBooking(bookingData, {
      onSuccess: () => reset(),
    });
  }

  return (
    <StyledDateSelector>
      <DayPicker
        mode="range"
        onSelect={(range) => {
          reset({ ...watch(), startDate: range?.from, endDate: range?.to });
        }}
        selected={{ from: startDate, to: endDate }}
        min={minNights + 1}
        max={maxNights}
        fromMonth={new Date()}
        fromDate={new Date()}
        numberOfMonths={2}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
      />

      {numNights > 0 && (
        <Form onSubmit={handleSubmit(onSubmit)}>
          {/* ADD GUESTS COUNT FIELD */}
          <FormRow label="Number of Guests">
            <Input
              type="number"
              id="guestsCount"
              disabled={isCreating}
              {...register("guestsCount", {
                required: "Number of guests is required",
                min: { value: 1, message: "At least 1 guest required" },
                max: {
                  value: cabin.capacity,
                  message: `Maximum ${cabin.capacity} guests allowed`,
                },
              })}
              defaultValue={1}
            />
          </FormRow>

          <FormRow label="Notes / Special Requests">
            <Textarea id="note" disabled={isCreating} {...register("note")} />
          </FormRow>

          <PriceInfo>
            <span>
              Total Price: <strong>{formatCurrency(totalPrice)}</strong> (
              {numNights} nights)
            </span>
            <Button disabled={isCreating}>Book Now</Button>
          </PriceInfo>
        </Form>
      )}
    </StyledDateSelector>
  );
}

export default DateSelector;
