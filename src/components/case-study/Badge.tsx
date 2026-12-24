import React from "react";
import { FeatureStatus } from "@/types/project";

interface BadgeProps {
  status: FeatureStatus;
  label?: string;
  className?: string;
}

export function Badge({ status, label, className = "" }: BadgeProps) {
  const isProduction = status === "production";
  const defaultLabel = isProduction ? "Production" : "Experimental";
  const displayText = label ?? defaultLabel;

  const styleClasses = isProduction
    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
    : "bg-amber-500/10 text-amber-400 border-amber-500/30";

  return (
    <span
      data-testid={`badge-${status}`}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border ${styleClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full ${isProduction ? "bg-emerald-400" : "bg-amber-400"}`}
      />
      {displayText}
    </span>
  );
}
