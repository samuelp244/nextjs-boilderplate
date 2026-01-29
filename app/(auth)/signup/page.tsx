import { SignupForm } from "@/components/auth/SignupForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-sm space-y-6">
        {/* <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Create an account
          </h1>
          <p className="text-muted-foreground text-sm">
            Enter your email below to create your account
          </p>
        </div> */}
        <SignupForm />
        <p className="text-muted-foreground px-8 text-center text-sm">
          <Link
            href="/login"
            className="hover:text-foreground/80 underline underline-offset-4"
          >
            Already have an account? Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
