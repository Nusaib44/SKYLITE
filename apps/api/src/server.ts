import "dotenv/config";
import { loadEnv } from "./config/env.js";
import { connectMongo } from "./db/mongoose.js";
import { createApp } from "./app.js";

const env = loadEnv();

await connectMongo(env.MONGODB_URI);

const app = createApp({ corsOrigin: env.CORS_ORIGIN });
if (env.TRUST_PROXY) {
  app.set("trust proxy", env.TRUST_PROXY);
}

app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`@skylite/api listening on http://localhost:${env.PORT}`);
});
