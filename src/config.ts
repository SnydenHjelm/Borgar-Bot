import dotenv from "dotenv";

dotenv.config();

const {DISCORD_TOKEN, DISCORD_CLIENT_ID} = process.env;

if (!DISCORD_CLIENT_ID || !DISCORD_TOKEN) {
    throw new Error("Missing env variables");
}

export const config = {
    DISCORD_TOKEN,
    DISCORD_CLIENT_ID
}