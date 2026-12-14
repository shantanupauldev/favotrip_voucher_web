// import { logVoucherLocal } from "./localLogger";
// import { logVoucherS3 } from "./s3VoucherLogger";

// const isLocal = process.env.NODE_ENV !== "production";

// export async function logVoucher({ message, data, level = "INFO" }) {
//   if (isLocal) {
//     return logVoucherLocal({ message, data, level });
//   }

//   return logVoucherS3({ message, data, level });
// }


import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

export async function logVoucher({ message, data, level = "INFO" }) {
  const now = new Date();

  const dateKey = now.toISOString().slice(0, 10);
  const key = `logs/vouchers/voucher-flow/${dateKey}/vouchers.log`;

  let existingLog = "";

  try {
    const res = await s3.send(
      new GetObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
      })
    );

    existingLog = await res.Body.transformToString();
  } catch {
    // First write of the day — absence is acceptable
  }

  const line =
    `${now.toISOString()} ${level} VOUCHER ` +
    `${message} ${JSON.stringify(data)}\n`;

  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: key,
      Body: existingLog + line,
      ContentType: "text/plain",
    })
  );
}