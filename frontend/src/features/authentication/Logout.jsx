import { HiArrowRightOnRectangle } from "react-icons/hi2";
import ButtonIcon from "@/components/ui/form/ButtonIcon";
import { useLogout } from "./useLogout";
import SpinnerMini from "@/components/ui/feedback/SpinnerMini";

function Logout() {
  const { logout, isLoading } = useLogout();

  return (
    <ButtonIcon disabled={isLoading} onClick={logout}>
      {!isLoading ? <HiArrowRightOnRectangle /> : <SpinnerMini />}
    </ButtonIcon>
  );
}

export default Logout;
