import { config } from "dotenv";

config({ path: `.env.${process.env.NODE_ENV || "development"}.local`})

export const {NODE_ENV, PORT, MONGO_URI, JWT_SECRET, ARCJET_ENV, QSTASH_URL, QSTASH_CURRENT_SIGNING_KEY, QSTASH_TOKEN, JWT_EXPIRE, SERVER_URL, ARCJECT_KEY, QSTASH_NEXT_SIGNING_KEY, EMAIL_PASSWORD} = process.env;