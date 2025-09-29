import { z } from "zod";

export const userSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  username: z.string(),
  temporary_token: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type UserData = z.infer<typeof userSchema>;

export const updateUserSchema = z.object({
  full_name: z.string(),
  username: z.string(),
});
export type UpdateUserForm = z.infer<typeof updateUserSchema>;

export const loginSchema = z.object({
  loginId: z.string(),
  password: z.string(),
});

export type LoginForm = z.infer<typeof loginSchema>;

export const tokenSchema = z.object({
  id: z.string(),
  token: z.string(),
});
export type TokenData = z.infer<typeof tokenSchema>;
