// src/utils/token.utils.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export function signToken(user) {
  // Embed `id` in token payload so controllers expect req.user.id
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
}
