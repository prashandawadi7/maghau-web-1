import { z } from "zod";

/**
 * Central source of truth for auth form validation. Used by React Hook
 * Form on the client (via @hookform/resolvers/zod) — re-import these
 * same schemas anywhere server-side validation of the same data is
 * needed, so the rules never drift out of sync.
 */

export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Enter a valid email address");

/**
 * Strong password policy: 8+ chars, at least one uppercase, one
 * lowercase, one number, and one special character. Balances real
 * security with not being so strict it frustrates users signing up
 * on a quick-commerce app.
 */
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password is too long") // bcrypt's practical limit
  .regex(/[a-z]/, "Include at least one lowercase letter")
  .regex(/[A-Z]/, "Include at least one uppercase letter")
  .regex(/[0-9]/, "Include at least one number")
  .regex(/[^a-zA-Z0-9]/, "Include at least one special character");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Enter your full name")
      .max(80, "Name is too long"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password"),
    // Not shown in the UI yet — see role system notes in schemas/auth.ts
    // and docs/AUTH_SETUP.md. Defaults to "customer" at signup; other
    // roles are provisioned by invite/admin action, not self-signup.
    role: z.literal("customer").default("customer"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

/**
 * Structured for future phone-based auth: a separate schema (rather than
 * bolting an optional phone field onto loginSchema) means phone login can
 * be added as its own flow/component without reshaping the email flow.
 */
export const phoneSchema = z.object({
  phone: z
    .string()
    .regex(/^(\+977)?9[678]\d{8}$/, "Enter a valid Nepali mobile number"),
});
export type PhoneInput = z.infer<typeof phoneSchema>;
