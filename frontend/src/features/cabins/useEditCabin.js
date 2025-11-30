import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
// 👇 CORRECTED IMPORT PATH
import { updateCabin as updateCabinApi } from "@/services/cabinService";

export function useEditCabin() {
  const queryClient = useQueryClient();

  const { mutate: editCabin, isLoading: isEditing } = useMutation({
    // 👇 Use your specific updateCabin service function
    mutationFn: ({ id, cabinData }) => updateCabinApi(id, cabinData),
    onSuccess: () => {
      toast.success("Cabin successfully edited");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editCabin };
}
