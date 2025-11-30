import { body, param, validationResult } from "express-validator";

// A function to handle the result of the validation
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Define the validation rules for creating a cabin
const createCabinRules = [
  body("name")
    .notEmpty()
    .withMessage("Cabin name is required.")
    .isString()
    .withMessage("Cabin name must be a string."),

  body("capacity")
    .notEmpty()
    .withMessage("Capacity is required.")
    .isInt({ min: 1 })
    .withMessage("Capacity must be a number greater than 0."),

  body("pricePerNight")
    .notEmpty()
    .withMessage("Price per night is required.")
    .isFloat({ min: 1 })
    .withMessage("Price must be a number greater than 0."),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string."),
];

const registerUserRules = [
  body("name").notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Please provide a valid email."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long."),
];

// Define the validation rules for user login
const loginUserRules = [
  body("email").isEmail().withMessage("Please provide a valid email."),
  body("password").notEmpty().withMessage("Password is required."),
];

export {
  createCabinRules,
  handleValidationErrors,
  registerUserRules, // ✅ Export the new rules
  loginUserRules, // ✅ Export the new rules
};
const validateMongoId = (paramName) =>
  param(paramName).isMongoId().withMessage(`Invalid ${paramName} format`);

// Define the validation rules for creating a booking
const createBookingRules = [
  body("cabinId").isMongoId().withMessage("A valid cabin ID is required."),
  body("startDate")
    .isISO8601()
    .toDate()
    .withMessage("A valid start date is required."),
  body("endDate")
    .isISO8601()
    .toDate()
    .withMessage("A valid end date is required.")
    // Custom validator to ensure end date is after start date
    .custom((endDate, { req }) => {
      if (new Date(endDate) <= new Date(req.body.startDate)) {
        throw new Error("End date must be after the start date.");
      }
      return true;
    }),
  body("pets")
    .optional()
    .isBoolean()
    .withMessage("Pets field must be true or false."),
  body("note").optional().isString().withMessage("Note must be a string."),
];

// Define validation rules for updating a booking's status
const updateBookingStatusRules = [
  body("status")
    .isIn(["verified", "declined", "checked-in", "checked-out", "cancelled"])
    .withMessage("Invalid status value."),
  // Custom validator: if status is 'declined', a reason is required
  body("declineReason")
    .if(body("status").equals("declined"))
    .notEmpty()
    .withMessage("Decline reason is required when declining a booking."),
];
const createMessageRules = [
  body("name").notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Please provide a valid email."),
  body("message")
    .isLength({ min: 10 })
    .withMessage("Message must be at least 10 characters long."),
];

// Define validation rules for an admin's reply
const replyToMessageRules = [
  body("reply").notEmpty().withMessage("Reply text cannot be empty."),
];

const updateSettingsRules = [
  body("minNights")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Minimum nights must be a positive number."),
  body("maxNights")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Maximum nights must be a positive number."),
  body("maxGuests")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Maximum guests must be a positive number."),
  body("defaultPrice")
    .optional()
    .isFloat({ min: 1 })
    .withMessage("Default price must be a positive number."),
  body("currency")
    .optional()
    .isString()
    .isLength({ min: 3, max: 3 })
    .withMessage("Currency must be a 3-letter code (e.g., INR)."),
];

const updateUserRules = [
  body("name")
    .optional() // This field is not required
    .notEmpty()
    .withMessage("Name cannot be empty."),
  body("password")
    .optional() // This field is not required
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long."),
];

const wishlistRules = [
  body("cabinId").isMongoId().withMessage("A valid cabin ID is required."),
];

export {
  validateMongoId,
  createBookingRules,
  updateBookingStatusRules,
  createMessageRules,
  replyToMessageRules,
  updateSettingsRules,
  updateUserRules,
  wishlistRules,
};
