import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center px-6 py-16">
      <p className="text-muted-foreground text-sm font-medium tracking-[0.2em] uppercase">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-6 sm:text-base">
        The page you requested does not exist or is not available yet.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return home</Link>
      </Button>
    </main>
  );
}
