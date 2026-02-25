import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import profileRoute from "./routes/profile.route";
import ixAuth from "./plugins/ixAuth";
import localAuthRoutes from "./routes/localAuth.route";
import meRoutes from "./routes/me.route";
import googleExchange from "./routes/googleExchange.route";

const app = Fastify({
  logger: true,
});


app.get("/", async () => {
  return { status: "InnovationX API running 🚀" };
});

// Register plugins
app.register(cors, { origin: true });
app.register(ixAuth);
app.register(localAuthRoutes);
app.register(meRoutes);
app.register(profileRoute);
app.register(googleExchange);



const start = async () => {
  try {
    await app.listen({ port: 4000 });
    console.log("Server running at http://localhost:4000");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

app.ready(() => app.printRoutes());
start();