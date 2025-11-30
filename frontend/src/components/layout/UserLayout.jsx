// src/components/layout/UserLayout.jsx

import { Outlet } from "react-router-dom";
import styled from "styled-components";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import UserNav from "@/components/layout/UserNav"; // This was imported but not used

const StyledLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
  height: 100vh;
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: scroll;
`;

const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

// CORRECTED: The function name is now UserLayout
function UserLayout() {
  return (
    <StyledLayout>
      <Header />
      {/* The UserNav component now correctly placed inside the Sidebar */}
      <Sidebar>
        <UserNav />
      </Sidebar>
      <Main>
        <Container>
          <Outlet />
        </Container>
        <Footer />
      </Main>
    </StyledLayout>
  );
}

// CORRECTED: The export is now UserLayout
export default UserLayout;
