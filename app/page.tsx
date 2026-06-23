import { ArrowRight, ShieldCheck, Sparkles, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { APP_NAME } from "@/lib/constants";

const highlights = [
  {
    icon: Sparkles,
    title: "Charity-first positioning",
    description: "Editorial presentation focused on community impact and trust.",
  },
  {
    icon: Target,
    title: "Server-first architecture",
    description: "Next.js App Router structure prepared for secure server-side logic.",
  },
  {
    icon: ShieldCheck,
    title: "Production-ready foundation",
    description: "TypeScript, linting, environment handling, and shared utilities are wired.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8">
      <header className="border-border flex items-center justify-between gap-4 border-b pb-6">
        <div>
          <Badge variant="secondary">Project setup</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-pretty sm:text-5xl">
            {APP_NAME}
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-6 sm:text-base">
            The application scaffold is ready for database, authentication, and feature work.
          </p>
        </div>
        <Button className="hidden sm:inline-flex">
          Continue setup
          <ArrowRight className="h-4 w-4" />
        </Button>
      </header>

      <section className="grid flex-1 gap-6 py-8 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="p-6">
              <div className="border-border bg-muted flex h-11 w-11 items-center justify-center rounded-full border">
                <Icon className="text-foreground h-5 w-5" />
              </div>
              <h2 className="mt-5 text-lg font-medium">{item.title}</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{item.description}</p>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
