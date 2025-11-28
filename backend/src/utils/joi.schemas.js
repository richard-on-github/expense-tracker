import Joi from "joi";
import mongoose from "mongoose";

const objectIdValidator = Joi.custom((value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.error("any.invalid");
  }
  return value;
}, "ObjectId validation");

const authSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().optional(),
});

const categorySchema = Joi.object({
  name: Joi.string().min(2).required(),
  color: Joi.string()
    .pattern(/^#([0-9a-f]{3}){1,2}$/i)
    .optional(),
  type: Joi.string().valid("expense", "income", "transfer").default("expense"),
});

const transactionSchema = Joi.object({
  amount: Joi.number().min(0.01).required(),
  type: Joi.string().valid("expense", "income").required(),
  description: Joi.string().optional(),
  date: Joi.date().default(Date.now),
  category: objectIdValidator.required(),
});

const goalSchema = Joi.object({
  name: Joi.string().min(3).required(),
  targetAmount: Joi.number().min(1).required(),
  savedAmount: Joi.number().min(0).default(0),
  savingsRateAmount: Joi.number().min(0).default(0),
  savingsRatePeriod: Joi.string()
    .valid("day", "week", "month")
    .default("month"),
  targetDate: Joi.date().optional(),
});

const debtSchema = Joi.object({
  debtor: objectIdValidator.required(),
  creditor: objectIdValidator.required(),
  amount: Joi.number().min(0.01).required(),
  isConfirmed: Joi.boolean().default(false),
  dueDate: Joi.date().optional(),
  interestRate: Joi.number().min(0).default(0),
  motif: Joi.string().optional(),
});

const collectiveGoalSchema = Joi.object({
  name: Joi.string().min(3).required(),
  targetAmount: Joi.number().min(1).optional(),
  contributionAmount: Joi.number().min(0.01).required(),
  contributionFrequency: Joi.string()
    .valid("weekly", "monthly", "quarterly")
    .required(),
  treasurer: objectIdValidator.required(),
  members: Joi.array().items(objectIdValidator).required().min(2),
});

const contributionSchema = Joi.object({
  collectiveGoal: objectIdValidator.required(),
  member: objectIdValidator.required(),
  amount: Joi.number().min(0.01).required(),
  isPaid: Joi.boolean().default(false),
  datePaid: Joi.date().default(Date.now),
});

export {
  authSchema,
  categorySchema,
  transactionSchema,
  goalSchema,
  debtSchema,
  collectiveGoalSchema,
  contributionSchema,
};
