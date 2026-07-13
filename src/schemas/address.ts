import { z } from "zod";

export const addressLabelSchema = z.enum(["Home", "Work", "Other"]);

export const addressSchema = z.object({
  label: addressLabelSchema,
  fullName: z.string().min(2, "Enter the recipient's full name").max(80),
  phone: z
    .string()
    .regex(/^(\+977)?9[678]\d{8}$/, "Enter a valid Nepali mobile number"),
  province: z.string().min(1, "Select a province"),
  district: z.string().min(1, "Select a district"),
  city: z.string().min(1, "Enter a city or municipality"),
  ward: z.string().min(1, "Enter a ward number"),
  street: z.string().min(3, "Enter a street address"),
  landmark: z.string().optional(),
});

export type AddressInput = z.infer<typeof addressSchema>;
