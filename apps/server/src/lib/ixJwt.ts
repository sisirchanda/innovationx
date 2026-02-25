import jwt from "jsonwebtoken";

export function signIxToken(payload: { userId: string; email: string }) {
  return jwt.sign(payload, process.env.IX_JWT_SECRET!, { expiresIn: "7d" });
}

export function verifyIxToken(token: string) {
  return jwt.verify(token, process.env.IX_JWT_SECRET!) as { userId: string; email: string };
}