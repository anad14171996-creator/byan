"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useDashboardStore } from "@/store/dashboardStore";

type FieldErrors = {
  name?: string[];
  email?: string[];
  password?: string[];
};

export function SignupForm() {
  const router = useRouter();
  const setCurrentUser = useDashboardStore((state) => state.setCurrentUser);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors?.fieldErrors) {
          setFieldErrors(data.errors.fieldErrors);
        }
        setFormError(data.message ?? null);
        return;
      }

      setCurrentUser(data.user);
      router.push("/dashboard");
      router.refresh();
    } catch {
      setFormError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input id="name" name="name" label="Name" placeholder="Jane Doe" required error={fieldErrors.name?.[0]} />
      <Input id="email" name="email" type="email" label="Email" placeholder="you@example.com" required error={fieldErrors.email?.[0]} />
      <Input id="password" name="password" type="password" label="Password" placeholder="••••••••" required error={fieldErrors.password?.[0]} />

      {formError && (
        <p translate="no" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {formError}
        </p>
      )}

      <Button type="submit" isLoading={isSubmitting} className="w-full mt-2">
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand hover:text-brand-dark">
          Sign in
        </Link>
      </p>
    </form>
  );
}
