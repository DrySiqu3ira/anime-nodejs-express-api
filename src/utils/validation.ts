import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

export const animeValidationRules = () => [
  body("title").isString().notEmpty(),
  body("synopsis").isString().notEmpty(),
  body("year").isInt({ min: 1900, max: 2100 }),
  body("protagonists").isArray({ min: 1 }),
];

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
};
