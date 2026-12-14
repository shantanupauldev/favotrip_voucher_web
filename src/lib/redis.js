import Redis from "ioredis";

let redis;

if (!global.__redis) {
  global.__redis = new Redis(process.env.REDIS_HOST || `redis`);
}

redis = global.__redis;

export default redis;
