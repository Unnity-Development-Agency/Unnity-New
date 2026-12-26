import { connect, disconnect, reportFailure } from "./db.js";

try {
  await connect();
  console.log("MongoDB ping succeeded");
} catch (error) {
  reportFailure(error);
} finally {
  await disconnect();
}
