"use client";

import * as React from "react";
import { useActionState } from "react";
import { CircleAlert, LoaderCircle, Lock } from "lucide-react";
import { loginDocsAdmin, type DocsLoginState } from "@/app/actions/docs-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/layout/container";

const initialState: DocsLoginState = {};

export function DocsLoginForm({ nextPath }: { nextPath?: string }) {
  const [state, formAction, pending] = useActionState(loginDocsAdmin, initialState);

  return (
    <section className="flex min-h-[calc(100dvh-10rem)] items-center pt-28 pb-16">
      <Container>
        <div className="mx-auto max-w-md rounded-2xl border bg-card p-8 shadow-card">
          <div className="flex flex-col items-center text-center">
            <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
              <Lock className="size-6" aria-hidden />
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
              Document Studio Login
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in with your authorized admin account to edit and download certificates, appointment letters, and invoices.
            </p>
          </div>

          <form action={formAction} className="mt-7 grid gap-4">
            <input type="hidden" name="next" value={nextPath ?? "/docs"} />

            <div className="grid gap-1.5">
              <Label htmlFor="docs-email">Admin Email</Label>
              <Input
                id="docs-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="admin@nvtechnolabs.in"
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="docs-password">Password</Label>
              <Input
                id="docs-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
              />
            </div>

            {state?.error ? (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-xs font-medium text-destructive"
              >
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                {state.error}
              </p>
            ) : null}

            <Button type="submit" size="lg" disabled={pending} className="mt-2 w-full">
              {pending ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden />
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
