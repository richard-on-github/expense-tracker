import dotenv from "dotenv";
import { connectDB, logger } from "../config/index.js";
import { User, Category, Transaction } from "../models/index.js";
import mongoose from "mongoose";

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // 1. Clear previous data
    await User.deleteMany();
    await Category.deleteMany();
    await Transaction.deleteMany();
    // Clear other models if you add seeds for them

    logger.info("Data cleared successfully.");

    // 2. Create Test Users (Passwords are '123456' before hashing)
    const user1 = await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "123", // Will be hashed by pre-save hook
    });

    const user2 = await User.create({
      name: "Jane Smith",
      email: "jane@example.com",
      password: "123",
    });

    // 3. Create Categories for User 1
    const categories1 = await Category.insertMany([
      { user: user1._id, name: "Groceries", color: "#FF5733", type: "expense" },
      { user: user1._id, name: "Salary", color: "#33FF57", type: "income" },
      { user: user1._id, name: "Rent", color: "#3357FF", type: "expense" },
      { user: user1._id, name: "Travel", color: "#FF33A1", type: "expense" },
    ]);

    // 4. Create sample Transactions for User 1
    const [groceries, salary, rent, travel] = categories1;

    await Transaction.insertMany([
      {
        user: user1._id,
        amount: 2500,
        type: "income",
        description: "Monthly Salary",
        date: new Date("2025-10-01"),
        category: salary._id,
      },
      {
        user: user1._id,
        amount: 950,
        type: "expense",
        description: "Apartment Rent",
        date: new Date("2025-10-02"),
        category: rent._id,
      },
      {
        user: user1._id,
        amount: 85.5,
        type: "expense",
        description: "Weekly grocery run",
        date: new Date("2025-10-05"),
        category: groceries._id,
      },
      {
        user: user1._id,
        amount: 150.0,
        type: "expense",
        description: "Train tickets",
        date: new Date("2025-10-10"),
        category: travel._id,
      },
    ]);

    logger.info("Data Imported Successfully!");
    process.exit();
  } catch (error) {
    logger.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Category.deleteMany();
    await Transaction.deleteMany();
    // Add other model cleanups

    logger.info("Data Destroyed Successfully!");
    process.exit();
  } catch (error) {
    logger.error(`Error with data destruction: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
