import Form from "@/components/ui/form/Form";
import FormRow from "@/components/ui/form/FormRow";
import Input from "@/components/ui/form/Input";
import Spinner from "@/components/ui/feedback/Spinner";
import { useSettings } from "@/features/settings/useSettings";
import { useUpdateSetting } from "@/features/settings/useUpdateSetting";

function UpdateSettingsForm() {
  const { isLoading, settings = {} } = useSettings();
  const { isUpdating, updateSetting } = useUpdateSetting();

  // Destructure for easier access
  const { minNights, maxNights, maxGuests, defaultPrice, currency } = settings;

  if (isLoading) return <Spinner />;

  function handleUpdate(e, field) {
    const { value } = e.target;
    if (!value) return;
    updateSetting({ [field]: value });
  }

  return (
    <Form>
      <FormRow label="Minimum nights/booking">
        <Input
          type="number"
          id="min-nights"
          defaultValue={minNights}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "minNights")}
        />
      </FormRow>
      <FormRow label="Maximum nights/booking">
        <Input
          type="number"
          id="max-nights"
          defaultValue={maxNights}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "maxNights")}
        />
      </FormRow>

      <FormRow label="Maximum guests/booking">
        <Input
          type="number"
          id="max-guests"
          defaultValue={maxGuests}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "maxGuests")}
        />
      </FormRow>

      <FormRow label="Default cabin price">
        <Input
          type="number"
          id="default-price"
          defaultValue={defaultPrice}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "defaultPrice")}
        />
      </FormRow>

      <FormRow label="Currency">
        <Input
          type="text"
          id="currency"
          defaultValue={currency}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "currency")}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
