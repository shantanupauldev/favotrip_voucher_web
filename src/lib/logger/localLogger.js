import fs from "fs/promises";
import path from "path";

export async function logVoucherLocal({ message, data, level = "INFO" }) {
  const now = new Date();
  const dateKey = now.toISOString().slice(0, 10);

  const logDir = path.join(
    process.cwd(),
    "logs",
    "vouchers",
    "voucher-flow",
    dateKey
  );

  const logFile = path.join(logDir, "vouchers.log");

  const line =
    `${now.toISOString()} ${level} VOUCHER ` +
    `${message} ${JSON.stringify(data)}\n`;

  try {
    await fs.mkdir(logDir, { recursive: true });
    await fs.appendFile(logFile, line, "utf8");
  } catch (err) {
    console.error("Local log failed:", err);
  }
}
