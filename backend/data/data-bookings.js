import { add } from "date-fns";

function fromToday(numDays, withTime = false) {
  const date = add(new Date(), { days: numDays });
  if (!withTime) date.setUTCHours(0, 0, 0, 0);
  return date.toISOString().slice(0, -1);
}

export const bookings = [
  // All userId values are now between 1 and 5
  {
    createdAt: fromToday(-20, true),
    startDate: fromToday(0),
    endDate: fromToday(7),
    cabinId: 1,
    userId: 2, // Corrected
    note: "I have a gluten allergy...",
    guestsCount: 1,
  },
  {
    createdAt: fromToday(-20, true),
    startDate: fromToday(0),
    endDate: fromToday(7),
    cabinId: 2,
    userId: 3, // Corrected
    note: "Bringing our small dog.",
    guestsCount: 2,
  },
  {
    createdAt: fromToday(-15, true),
    startDate: fromToday(5),
    endDate: fromToday(12),
    cabinId: 3,
    userId: 4, // Corrected
    note: "",
    guestsCount: 3,
  },
  {
    createdAt: fromToday(-10, true),
    startDate: fromToday(10),
    endDate: fromToday(15),
    cabinId: 4,
    userId: 5, // Corrected
    note: "Need a high chair for a baby.",
    guestsCount: 2,
  },
  {
    createdAt: fromToday(-5, true),
    startDate: fromToday(15),
    endDate: fromToday(20),
    cabinId: 5,
    userId: 1, // Corrected
    note: "",
    guestsCount: 4,
  },
  {
    createdAt: fromToday(-2, true),
    startDate: fromToday(20),
    endDate: fromToday(25),
    cabinId: 6,
    userId: 2, // Corrected
    note: "Late check-in, around 10 PM.",
    guestsCount: 5,
  },
  {
    createdAt: fromToday(0, true),
    startDate: fromToday(25),
    endDate: fromToday(30),
    cabinId: 7,
    userId: 3, // Corrected
    note: "",
    guestsCount: 6,
  },
  {
    createdAt: fromToday(0, true),
    startDate: fromToday(30),
    endDate: fromToday(35),
    cabinId: 8,
    userId: 4, // Corrected
    note: "",
    guestsCount: 7,
  },
];
