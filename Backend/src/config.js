import dns from "node:dns";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { z } from "zod";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });
const result = z.object({
  DNS_SERVERS: z.string().optional(),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//),
  MONGODB_USERNAME: z.string().optional(),
  MONGODB_PASSWORD: z.string().optional(),
  MONGODB_DB: z.string().min(1).optional(),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  CLIENT_ORIGIN: z.url().default("http://localhost:3000"),
}).safeParse(process.env);

if (!result.success) {
  throw new Error("Check backend settings for " + result.error.issues.map(i => i.path.join(".")).join(", "));
}
export const config = result.data;
if (config.DNS_SERVERS) dns.setServers(config.DNS_SERVERS.split(",").map(value => value.trim()));
