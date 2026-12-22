const port = process.env.PORT;
const mongoUri = process.env.MONGO_URI;
const tokenSecret = process.env.JWT_TOKEN_SECRET;
const tokenExpiry = process.env.JWT_TOKEN_EXPIRY;

export { port, mongoUri, tokenSecret, tokenExpiry };
