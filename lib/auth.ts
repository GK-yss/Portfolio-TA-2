import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
    database: new Pool({
        connectionString: process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/postgres",
    }),
    emailAndPassword: {
        enabled: true,
    },
    secret: process.env.BETTER_AUTH_SECRET || "default_development_secret_please_change_in_production",
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
});
