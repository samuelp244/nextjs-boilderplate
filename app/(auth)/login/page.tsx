import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-sm space-y-6">
        {/* <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Login</h1>
          <p className="text-muted-foreground text-sm">
            Enter your email below to login to your account
          </p>
        </div> */}
        <LoginForm />
        <p className="text-muted-foreground px-8 text-center text-sm">
          <Link
            href="/signup"
            className="hover:text-foreground/80 underline underline-offset-4"
          >
            Don&apos;t have an account? Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
