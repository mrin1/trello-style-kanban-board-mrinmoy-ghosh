import { forgotPasswordSchema, loginSchema, registerSchema, updatePasswordSchema } from "@/services/validation/validation";
import * as yup from "yup";


export type ForgotPasswordData = yup.InferType<typeof forgotPasswordSchema>;

export type RegisterFormData = yup.InferType<typeof registerSchema>;

export type LoginFormData = yup.InferType<typeof loginSchema>;
export type UpdatePasswordData = yup.InferType<typeof updatePasswordSchema>;
