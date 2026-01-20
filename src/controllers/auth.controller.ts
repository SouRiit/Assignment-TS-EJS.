import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User";

export const register = async (
  req: Request,
  res: Response
): Promise<void> => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

export const login = async (
  req: Request,
  res: Response
): Promise<void> => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    res.sendStatus(401);
    return;
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "1h" }
  );

  res.json({ token });
};
