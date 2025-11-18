import { body, validationResult } from "express-validator";

const loginValidator = [
  body("username")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Username is required if provided.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Username must be 3–100 characters long.")
    .custom((value) => {
      if (/\s/.test(value)) {
        throw new Error("Username must not contain spaces.");
      }
      return true;
    }),

  body("email")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Email is required if provided.")
    .isEmail()
    .withMessage("Invalid email format.")
    .custom((value) => {
      const allowedDomains = ["gmail.com", "proton.me", "yahoo.com"];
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
    .withMessage("Password is required.")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters."),

  (req, res, next) => {
    const { username, email } = req.body;

    if (!username && !email) {
      return res.status(400).json({
        errors: [
          {
            msg: "Either username or email is required.",
            param: "username_or_email",
            location: "body",
          },
        ],
      });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    next();
  },
];

export default loginValidator