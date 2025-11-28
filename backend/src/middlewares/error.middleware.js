import { logger } from "../config/winston.config.js";

const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  logger.error(`Error: ${err.message}`, {
    stack: process.env.NODE_ENV === "production" ? "🥞" : err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    return res
      .status(400)
      .json({ message: "Validation failed", errors: errorMessages });
  }
  next();
};

export { notFound, errorHandler, validate };
