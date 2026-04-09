import User from "../models/users.js";
import bcrypt from "bcrypt";
export const createUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(401).json({ message: "Please Fill all the blanks" });
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      message: "Created Successfully",
      name: newUser.username,
      email: newUser.email,
    });
  } catch (error) {
    next(error);
  }
};

export const findusers = async (req, res, next) => {
  const users = await User.find().select("-password");
  res.status(201).json(users);
};

export const findUserId = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not Found" });
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not Found" });

    res.status(201).json({ message: "User deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const update = await User.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");
    if (!update) return res.status(401).json({ message: "User not Exist" });
    res.status(201).json(update);
  } catch (error) {
    next(error);
  }
};
