import styled from "styled-components";

const StyledFooter = styled.footer`
  background-color: var(--color-grey-50);
  padding: 2.4rem;
  border-top: 1px solid var(--color-grey-100);

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 1.4rem;
  color: var(--color-grey-500);
`;

function Footer() {
  return (
    <StyledFooter>
      <p>
        &copy; {new Date().getFullYear()} Serene Valley. All rights reserved.
      </p>
    </StyledFooter>
  );
}

export default Footer;
