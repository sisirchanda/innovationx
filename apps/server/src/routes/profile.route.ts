import { FastifyInstance } from "fastify";
import prisma from "../lib/prisma";

export default async function profileRoute(app: FastifyInstance) {

  app.post(
    "/profile/upsert",
    { preHandler: (app as any).requireAuth },
    async (req: any) => {
      const { firstName, lastName, email } = req.body;
      const userId = req.authUser.id;

      const profile = await prisma.profile.upsert({
        where: { id: userId },
        update: { firstName, lastName, email },
        create: {
          id: userId,
          firstName,
          lastName,
          email,
        },
      });

      return profile;
    }
  );

	app.get(
	  "/profile/me",
	  { preHandler: (app as any).requireAuth },
	  async (req: any) => {
		const profile = await prisma.profile.findUnique({
		  where: { id: req.authUser.id }, // keep as-is if this is Supabase-based
		});
		return { profile };
	  }
	);
}