import bcrypt from "bcryptjs";
import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const validatedFields = loginSchema.safeParse(body);

  if (!validatedFields.success) {
    return Response.json(
      { errors: z.flattenError(validatedFields.error) },
      { status: 400 }
    );
  }

  const { email, password } = validatedFields.data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  const passwordsMatch = existingUser
    ? await bcrypt.compare(password, existingUser.passwordHash)
    : false;

  if (!existingUser || !passwordsMatch) {
    return Response.json(
      { message: "Invalid email or password." },
      { status: 401 }
    );
  }

  await createSession(existingUser.id, existingUser.role);

  const { id, name, role, createdAt, updatedAt } = existingUser;
  return Response.json(
    { user: { id, email, name, role, createdAt, updatedAt } },
    { status: 200 }
  );
}
