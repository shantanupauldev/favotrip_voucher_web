export function writeLog(message, data = {}) {
  try {
    fetch("/api/logs/write", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, data }),
      keepalive: true, 
    });
  } catch {
  }
}
