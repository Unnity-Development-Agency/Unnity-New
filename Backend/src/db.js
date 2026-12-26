import mongoose from "mongoose";
import { config } from "./config.js";

export async function connect() {
  const { MONGODB_URI: uri, MONGODB_USERNAME: user, MONGODB_PASSWORD: pass } = config;
  const endpoint = uri.split("?")[0].split("://")[1];
  const dbName = config.MONGODB_DB || (endpoint.split("/")[1] ? undefined : "unnity_media");
  await mongoose.connect(uri, {
    ...(dbName && { dbName }),
    ...(!endpoint.includes("@") && user && pass && { user, pass }),
    serverSelectionTimeoutMS: 8000,
    maxPoolSize: 10,
    autoIndex: false,
    autoCreate: false,
  });
  await ping();
}

export async function ping() {
  if (mongoose.connection.readyState !== 1) throw new Error("Disconnected");
  await mongoose.connection.db.command({ ping: 1 }, { timeoutMS: 3000 });
}

export const disconnect = () => mongoose.disconnect();
export function reportFailure(error) {
  console.error("MongoDB connection failed", error.name, error.code ?? "");
  process.exitCode = 1;
}
