import React from "react";
import DatePicker from "react-datepicker";
import styled from "styled-components";

// This is the library's required CSS
import "react-datepicker/dist/react-datepicker.css";

// Here, we use styled-components to customize the look and feel
const StyledDatePickerWrapper = styled.div`
  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker__input-container input {
    /* Borrow styles from your existing Input component */
    width: 100%;
    border: 1px solid var(--color-grey-300);
    background-color: var(--color-grey-0);
    border-radius: var(--border-radius-sm);
    box-shadow: var(--shadow-sm);
    padding: 0.8rem 1.2rem;
    font-size: 1.4rem;
  }

  .react-datepicker {
    font-family: "Poppins", sans-serif;
    border-radius: var(--border-radius-md);
    border-color: var(--color-grey-200);
  }

  .react-datepicker__header {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }

  .react-datepicker__current-month,
  .react-datepicker-time__header,
  .react-datepicker-year-header {
    color: var(--color-brand-50);
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected {
    background-color: var(--color-brand-600);
  }
`;

// Our wrapper component passes all props down to the real DatePicker
function CustomDatePicker(props) {
  return (
    <StyledDatePickerWrapper>
      <DatePicker {...props} />
    </StyledDatePickerWrapper>
  );
}

export default CustomDatePicker;
