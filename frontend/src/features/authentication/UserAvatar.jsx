// src/components/UserAvatar.jsx - CORRECTED
import styled from "styled-components";
import { useUser } from "@/features/authentication/useUser";

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);
`;

const Avatar = styled.img`
  display: block;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  outline: 2px solid var(--color-grey-100);
`;

function UserAvatar() {
  const { data: user, isLoading, error } = useUser();

  if (isLoading) return null;
  if (error || !user) return null;

  // Debug: Check what's actually in user.profilePic
  console.log("User profilePic:", user.profilePic);

  // Safe fallback for profile picture - FIXED LOGIC
  const getProfilePicUrl = () => {
    // If no profilePic or it's the default, use fallback
    if (
      !user.profilePic ||
      user.profilePic === "default.jpg" ||
      user.profilePic === "default-user.jpg"
    ) {
      return "/default-user.jpg";
    }

    // If profilePic already starts with http, use it as-is
    if (user.profilePic.startsWith("http")) {
      return user.profilePic;
    }

    // If profilePic starts with /uploads, it's already the correct path
    if (user.profilePic.startsWith("/uploads/")) {
      return `http://localhost:5001${user.profilePic}`;
    }

    // If it's just a filename, prepend the uploads path
    return `http://localhost:5001/uploads/${user.profilePic}`;
  };

  const profilePicUrl = getProfilePicUrl();
  console.log("Final profilePic URL:", profilePicUrl); // Debug

  return (
    <StyledUserAvatar>
      <Avatar
        src={profilePicUrl}
        alt={`Avatar of ${user.name}`}
        onError={(e) => {
          console.error("Image failed to load:", e.target.src);
          e.target.src = "/default-user.jpg"; // Fallback
        }}
      />
      <span>{user.name}</span>
    </StyledUserAvatar>
  );
}

export default UserAvatar;
