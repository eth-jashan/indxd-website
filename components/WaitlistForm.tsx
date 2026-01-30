"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { FloatingInput } from "@/components/ui/FloatingInput";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

interface WaitlistFormProps {
  source?: string;
  className?: string;
  onSuccess?: () => void;
}

type FormState = "idle" | "loading" | "success" | "error";

export function WaitlistForm({
  source = "landing",
  className,
  onSuccess,
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || state === "loading") return;

    setState("loading");
    setError("");

    try {
      const params = new URLSearchParams(window.location.search);

      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          utm_source: params.get("utm_source")??'',
          utm_medium: params.get("utm_medium")??'',
          utm_campaign: params.get("utm_campaign")??'',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setState("success");
      onSuccess?.();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (state === "success") {
    return (
      <div className={className}>
        <div className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <Check className="w-5 h-5 text-emerald-500" />
          <span className="text-sm font-medium text-emerald-500">
            You&apos;re in. We&apos;ll be in touch.
          </span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-3", className)}>
      <div className="flex gap-3 flex-responsive">
        <FloatingInput
          id="waitlist-input"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@company.com"
          disabled={state === "loading"}
        />
        <MagneticButton
          type="submit"
          variant="primary"
          disabled={state === "loading" || !email}
        >
          {state === "loading" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Join
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </MagneticButton>
      </div>

      {state === "error" && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </form>
  );
}
