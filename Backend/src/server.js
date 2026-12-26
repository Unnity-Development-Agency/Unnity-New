import { restore, runDue } from "./cms/router.js";
import { prepareHistory } from "./cms/history.js";
import { config } from "./config.js";
import { connect, disconnect, ping, reportFailure } from "./db.js";
import { createApp } from "./app.js";

const app = createApp({ origin: new URL(config.CLIENT_ORIGIN).origin, ping });
try {
  await connect();
  await prepareHistory();
  await restore();
  const tick = () => runDue().catch(() => console.error("Scheduled publish check failed"));
  await tick();
  const timer = setInterval(tick, 10000);
  timer.unref();
  const server = app.listen(config.PORT, "127.0.0.1", (error) => {
    if (error) {
      console.error("API startup failed", error.code);
      process.exitCode = 1;
      return void disconnect();
    }
    console.log("API listening on port", config.PORT);
  });
  const shutdown = () => server.close(() => void disconnect());
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
} catch (error) {
  reportFailure(error);
  await disconnect();
}
