import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve("./config/.env.development") });

export const { PORT, DB_USERNAME, DB_HOST, DB_PASSWORD, DB_PORT, DB_NAME } =
  process.env;
