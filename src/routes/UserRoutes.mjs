import { Router } from "express";
import { User } from "../models/User.mjs";
import { createUserValidationSchema } from "../utils/validationSchema.mjs";
import { checkSchema, validationResult, matchedData } from "express-validator";

const router = Router();

// Create a new User
router.post("/", checkSchema(createUserValidationSchema), async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const data = matchedData(req);
    console.log("Validated data:", data);

    const newUser = new User(data);
    const savedUser = await newUser.save();

    console.log("New saved User:", savedUser);
    res.status(201).send(savedUser);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Failed to create user", error: error.message });
  }
});

// Retrieve all the users
router.get("/", async(req,res) => {
  try {
    const users = await User.find();
    res.status(200).send(users)
  } catch (error) {
    res.status(500).json({message: "Server error", error: error.message})
  }
})

export default router;
