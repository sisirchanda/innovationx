import type { FastifyInstance } from "fastify";
import { z } from "zod";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";
import { signIxToken } from "../lib/ixJwt";

const RegisterBody = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

const LoginBody = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export default async function localAuthRoutes(app: FastifyInstance) {
  app.post("/auth/register", async (req, reply) => {
    const body = RegisterBody.parse(req.body);

    const existing = await prisma.user.findUnique({ where: { email: body.email } });
    if (existing) return reply.status(409).send({ error: "Email already exists" });

    const passwordHash = await bcrypt.hash(body.password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        passwordHash,
        authProvider: "local",
      },
      select: { id: true, email: true, firstName: true, lastName: true },
    });

    const token = signIxToken({ userId: user.id, email: user.email });
    return { token, user };
  });

  app.post("/auth/login", async (req, reply) => {
    const body = LoginBody.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email: body.email } });
    if (!user?.passwordHash) return reply.status(401).send({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(body.password, user.passwordHash);
    if (!ok) return reply.status(401).send({ error: "Invalid credentials" });

    const token = signIxToken({ userId: user.id, email: user.email });
    return {
      token,
      user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
    };
  });
}