import { body, validationResult } from "express-validator";

const passwordChangeValidator = [
  body("oldPassword")
    .trim()
    .notEmpty()
    .withMessage("Old Password Is Required.")
    .isLength({ min: 8 })
    .withMessage("Password must be of atleast 8 characters."),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password Is Required.")
    .isLength({ min: 8 })
    .withMessage("Password must be of atleast 8 characters."),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    next();
  },
];

export default passwordChangeValidator;
