import bcrypt from "bcryptjs";
import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";
import { signupSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const validatedFields = signupSchema.safeParse(body);

  if (!validatedFields.success) {
    return Response.json(
      { errors: z.flattenError(validatedFields.error) },
      { status: 400 }
    );
  }

  const { name, email, password } = validatedFields.data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return Response.json(
      { message: "An account with this email already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, passwordHash },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  await createSession(user.id, user.role);

  return Response.json({ user }, { status: 201 });
}
