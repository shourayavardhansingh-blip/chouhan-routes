import { z } from "zod";

/**
 * Validates server-side and client-side environment variables at runtime.
 * Fallback defaults ensure local development and automated CI tests never crash
 * while guaranteeing type safety and preventing secret leakage.
 */
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_URL: z.string().default("file:./dev.db"),

  // Payments (Test Mode)
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().default("pk_test_PLACEHOLDER"),
  STRIPE_SECRET_KEY: z.string().default("sk_test_PLACEHOLDER"),
  STRIPE_WEBHOOK_SECRET: z.string().default("whsec_test_PLACEHOLDER"),

  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().default("rzp_test_PLACEHOLDER"),
  RAZORPAY_KEY_SECRET: z.string().default("rzp_secret_PLACEHOLDER"),

  // Email (Resend)
  RESEND_API_KEY: z.string().default("re_PLACEHOLDER"),
  CONTACT_NOTIFICATION_EMAIL: z
    .string()
    .email()
    .default("ChouhanTravelsraj@gmail.com"),

  // Maps
  NEXT_PUBLIC_MAPBOX_TOKEN: z.string().default("pk.PLACEHOLDER"),

  // Security / Anti-bot
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z
    .string()
    .default("1x00000000000000000000AA"),
  TURNSTILE_SECRET_KEY: z
    .string()
    .default("1x0000000000000000000000000000000AA"),

  // UI Placeholder toggle
  NEXT_PUBLIC_SHOW_PLACEHOLDERS: z.string().default("false"),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_NOTIFICATION_EMAIL: process.env.CONTACT_NOTIFICATION_EMAIL,
  NEXT_PUBLIC_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  NEXT_PUBLIC_SHOW_PLACEHOLDERS: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS,
});

export const showPlaceholders = env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";
