"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center px-6 py-16">
      <p className="text-muted-foreground text-sm font-medium tracking-[0.2em] uppercase">
        Something went wrong
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        We could not load this page
      </h1>
      <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-6 sm:text-base">
        Please try again. If the issue persists, inspect the server logs.
      </p>
      <Button className="mt-8" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
