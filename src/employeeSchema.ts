
import { z } from "zod";

export const employeeSchema = z.object({
  firstName: z
    .string()
    .min(3, "First name must contain at least 3 characters"),

  lastName: z
    .string()
    .min(1, "Last name is required"),

  email: z
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone must contain exactly 10 digits"),

  age: z
    .number()
    .min(18, "Age must be at least 18")
    .max(60, "Age cannot exceed 60"),

  department: z
    .string()
    .min(1, "Please select a department"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),
});

// Generate TypeScript type from Zod schema
export type EmployeeFormData = z.infer<typeof employeeSchema>;
