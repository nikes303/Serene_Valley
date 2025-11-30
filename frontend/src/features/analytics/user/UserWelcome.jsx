import Heading from "@/components/ui/data-display/Heading";
import { useUser } from "@/features/authentication/useUser";
import SpinnerMini from "@/components/ui/feedback/SpinnerMini";

function UserWelcome() {
  const { user, isLoading } = useUser(); // 👈 1. Get the isLoading state

  // 👇 2. If loading, show a mini spinner
  if (isLoading) return <SpinnerMini />;

  // 👇 3. This will now only run when the user is loaded
  return (
    <Heading as="h1">
      {/* Use optional chaining for extra safety */}
      Welcome back, {user?.name?.split(" ")[0]}!
    </Heading>
  );
}

export default UserWelcome;
