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

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be 8+ characters"),
});

export function LoginForm() {
  const { signIn, isLoading } = useAuthStore();
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const result = loginSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        fieldErrors[String(err.path[0])] = err.message;
      });
      setFormErrors(fieldErrors);
      return;
    }

    await signIn(data.email as string, data.password as string);
    router.replace("/");
  };

  return (
    <Card className="mx-auto w-[400px] max-w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Enter your credentials below</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              name="email"
              type="email"
              placeholder="Enter your email"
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
              placeholder="Enter your password"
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
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
