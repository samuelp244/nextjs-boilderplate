"use client";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuthStore } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

const signupSchema = z.object({
  firstName: z.string().min(2, "First name is too short"),
  lastName: z.string().min(2, "Last name is too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be 8+ characters"),
});

export function SignupForm() {
  const { signUp, isLoading } = useAuthStore();
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = Object.fromEntries(formData);

    const result = signupSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        fieldErrors[String(err.path[0])] = err.message;
      });
      setFormErrors(fieldErrors);
      return;
    }

    await signUp(
      data.email as string,
      data.password as string,
      data.firstName as string,
      data.lastName as string,
    );
    router.replace("/");
  };

  return (
    <Card className="mx-auto w-[400px] max-w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Create an account</CardTitle>
        <CardDescription>Enter your details to get started</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Input
                name="firstName"
                placeholder="First Name"
                disabled={isLoading}
                onChange={() => {
                  if (formErrors.firstName) {
                    setFormErrors(prev => ({ ...prev, firstName: "" }));
                  }
                }}
              />
              {formErrors.firstName && (
                <p className="text-destructive px-2 text-sm">
                  {formErrors.firstName}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Input
                name="lastName"
                placeholder="Last Name"
                disabled={isLoading}
                onChange={() => {
                  if (formErrors.lastName) {
                    setFormErrors(prev => ({ ...prev, lastName: "" }));
                  }
                }}
              />
              {formErrors.lastName && (
                <p className="text-destructive px-2 text-sm">
                  {formErrors.lastName}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Input
              name="email"
              type="email"
              placeholder="Email"
              disabled={isLoading}
              onChange={() => {
                if (formErrors.email) {
                  setFormErrors(prev => ({ ...prev, email: "" }));
                }
              }}
            />
            {formErrors.email && (
              <p className="text-destructive px-2 text-sm">
                {formErrors.email}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Input
              name="password"
              type="password"
              placeholder="Password"
              disabled={isLoading}
              onChange={() => {
                if (formErrors.password) {
                  setFormErrors(prev => ({ ...prev, password: "" }));
                }
              }}
            />
            {formErrors.password && (
              <p className="text-destructive px-2 text-sm">
                {formErrors.password}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing up...
              </>
            ) : (
              "Sign Up"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
