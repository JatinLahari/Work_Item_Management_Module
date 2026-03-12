const { body, validationResult } = require("express-validator");

const workItemRules = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),

  body("status")
    .optional()
    .isIn(["todo", "in-progress", "review", "done"])
    .withMessage("Invalid status"),

  body("priority")
    .optional()
    .isIn(["low", "medium", "high", "critical"])
    .withMessage("Invalid priority"),
    
  body("dueDate")
    .optional({ nullable: true })
    .isISO8601()
    .withMessage("Invalid date format"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }
  next();
};

module.exports = { workItemRules, validate };
