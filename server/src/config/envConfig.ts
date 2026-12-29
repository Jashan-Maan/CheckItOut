import "dotenv/config";

const port = process.env.PORT || "5000";
const mongoUri = process.env.MONGO_URI;
const tokenSecret = process.env.JWT_TOKEN_SECRET;
const tokenExpiry = process.env.JWT_TOKEN_EXPIRY;
const nodeEnv = process.env.NODE_ENV || "development";

if (!mongoUri) {
  throw new Error("MONGO_URI is required");
}

if (!tokenSecret) {
  throw new Error("JWT_TOKEN_SECRET is required");
}

if (!tokenExpiry) {
  throw new Error("JWT_TOKEN_EXPIRY is required");
}

export { port, mongoUri, tokenSecret, tokenExpiry, nodeEnv };
