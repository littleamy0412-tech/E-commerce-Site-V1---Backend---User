import { body, validationResult } from "express-validator";

const createValidator = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username Is Required.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Username Must be of 3-100 characters.")
    .custom((value) => {
      if (/\s/.test(value))
        throw new Error("Username must not contain spaces.");
      return true;
    }),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Invalid email format.")
    .custom((value) => {
      const allowedDomains = ["gmail.com", "protom.me", "yahoo.com"];
      const domain = value.split("@")[1];
      if (!allowedDomains.includes(domain)) {
        throw new Error(
          `Email domain must be one of: ${allowedDomains.join(", ")}.`
        );
      }
      return true;
    })
    .toLowerCase(),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password Is required.")
    .isLength({ min: 8 })
    .withMessage("Password must at least be of 8 characters."),

  body("role")
    .optional()
    .isIn(["seller", "buyer", "admin"])
    .withMessage("Role must be seller, buyer, or admin"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export default createValidator