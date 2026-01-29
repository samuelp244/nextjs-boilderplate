"use client";

import Link from "next/link";
import { useAuthStore } from "@/hooks/useAuth";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import ThemeToggle from "../ui/theme-toggle";

export default function Navbar() {
  const { user, signOut, isLoggedIn } = useAuthStore();
  const router = useRouter();
  
  return (
    <nav className="border-border bg-background/95 supports-backdrop-filter:bg-background/60 border-b backdrop-blur sticky top-0">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold">
            SamX<span className="text-primary">Codes</span>
          </Link>
          {isLoggedIn && (
            <div className="hidden gap-4 md:flex">
              <Link
                href="/profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Profile
              </Link>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-muted-foreground mr-2 hidden text-sm md:inline">
                {user.email}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  signOut();
                  router.push("/");
                }}
              >
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" onClick={() => router.push("/signin")}>
                Sign In
              </Button>
              <Button size="sm" onClick={() => router.push("/signup")}>Sign Up</Button>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
