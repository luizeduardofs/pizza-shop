import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.url().nonempty().readonly(),
  API_BASE_URL: z.url().nonempty().readonly(),
  AUTH_REDIRECT_URL: z.url().nonempty().readonly(),
  JWT_SECRET_KEY: z.string().nonempty().readonly(),
});

export const env = envSchema.parse(process.env);
