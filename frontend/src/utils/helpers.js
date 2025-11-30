import { formatDistance, parseISO } from "date-fns";

// backend/utils/helpers.js
export const subtractDates = (dateStr1, dateStr2) => {
  try {
    const date1 = new Date(dateStr1);
    const date2 = new Date(dateStr2);

    // Check if dates are valid
    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) {
      console.error("Invalid dates:", dateStr1, dateStr2);
      return NaN;
    }

    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    console.log(
      `Date calculation: ${dateStr2} - ${dateStr1} = ${diffDays} days`
    ); // Debug

    return diffDays;
  } catch (error) {
    console.error("Error in subtractDates:", error);
    return NaN;
  }
};

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  })
    .replace("about ", "")
    .replace("in", "In");

export const getToday = function (options = {}) {
  const today = new Date();

  if (options?.end) today.setUTCHours(23, 59, 59, 999);
  else today.setUTCHours(0, 0, 0, 0);
  return today.toISOString();
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
    value
  );
