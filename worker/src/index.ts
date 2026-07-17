const service = "worker";

console.log(`${service} up`);

// Heartbeat so we can SEE the process is alive. In Phase 5 this loop is
// replaced by a BullMQ worker pulling real fab-shop jobs off Redis.
let beats = 0;
const timer = setInterval(() => {
  beats += 1;
  console.log(`${service} heartbeat #${beats}`);
}, 5000);

// Graceful shutdown: when Docker (or Ctrl+C) sends a stop signal, clear the
// timer and exit cleanly instead of being force-killed. Production discipline
// from day one.
function shutdown(signal: string) {
  console.log(`${service} received ${signal}, shutting down`);
  clearInterval(timer);
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
