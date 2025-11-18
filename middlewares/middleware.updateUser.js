import { body, validationResult } from "express-validator";

const updateUserValidator = [
  body("username")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Username must be 3–100 characters long.")
    .custom((value) => {
      if (/\s/.test(value)) throw new Error("Username must not contain spaces.");
      return true;
    }),

  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Invalid email format.")
    .custom((value) => {
      const allowedDomains = ["gmail.com", "proton.me", "yahoo.com"];
      const domain = value.split("@")[1];
      if (!allowedDomains.includes(domain)) {
        throw new Error(`Email domain must be one of: ${allowedDomains.join(", ")}.`);
      }
      return true;
    }),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export default updateUserValidator;
