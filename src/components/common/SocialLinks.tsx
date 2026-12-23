import React from "react";
import { COMPANY_DETAILS } from "@/data/company";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialLinks({ className, showLabels = false }: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {COMPANY_DETAILS.social.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow New Link Technologies on ${item.name}`}
          title={item.name}
          className={cn(
            "inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:text-white hover:bg-[#DC2626] hover:border-[#DC2626] transition-all duration-200",
            showLabels ? "gap-2 px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider" : "w-9 h-9"
          )}
        >
          <SocialIcon name={item.name} />
          {showLabels && <span>{item.name}</span>}
        </a>
      ))}
    </div>
  );
}
