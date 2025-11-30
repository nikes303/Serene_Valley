// src/components/layout/Sidebar.jsx

import styled from "styled-components";
import Logo from "@/components/ui/Logo";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);
  grid-row: 1 / -1;

  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

// By using `children`, this component becomes a reusable wrapper
function Sidebar({ children }) {
  return (
    <StyledSidebar>
      <Logo />
      {/* This will render <AdminNav /> or <UserNav /> */}
      {children}
    </StyledSidebar>
  );
}

export default Sidebar;
