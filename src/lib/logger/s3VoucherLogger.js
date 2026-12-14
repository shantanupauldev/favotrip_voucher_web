import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "./s3Client";

export async function logVoucherS3({ message, data, level = "INFO" }) {
  const now = new Date();

  const dateKey = now.toISOString().slice(0, 10);

  const key = `logs/vouchers/voucher-flow/${dateKey}/vouchers.log`;

  const line =
    `${now.toISOString()} ${level} VOUCHER ` +
    `${message} ${JSON.stringify(data)}\n`;

  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
        Body: line,
        ContentType: "text/plain",
      })
    );
  } catch (err) {
    console.error("S3 log failed:", err);
  }
}
