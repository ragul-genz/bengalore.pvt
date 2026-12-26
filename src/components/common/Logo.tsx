import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
}

export function Logo({
  variant = "light",
  size = "md",
  className,
  href = "/",
}: LogoProps) {
  const isDark = variant === "dark";

  const dimensions = {
    sm: { width: 140, height: 56, maxHeight: "max-h-[42px]" },
    md: { width: 175, height: 70, maxHeight: "max-h-[52px]" },
    lg: { width: 215, height: 86, maxHeight: "max-h-[64px]" },
  };

  const currentDim = dimensions[size];

  const content = isDark ? (
    <div
      className={cn(
        "inline-flex items-center bg-white px-2.5 py-1 rounded-xl border border-slate-700/60 shadow-sm transition-transform duration-200 hover:scale-[1.02]",
        className
      )}
    >
      <Image
        src="/logo/company-logo.png"
        alt="New Link Technologies Bangalore Pvt. Ltd. - Connecting Values"
        width={currentDim.width}
        height={currentDim.height}
        priority
        className={cn("w-auto object-contain", currentDim.maxHeight)}
      />
    </div>
  ) : (
    <div
      className={cn(
        "inline-flex items-center transition-transform duration-200 hover:scale-[1.02]",
        className
      )}
    >
      <Image
        src="/logo/company-logo-transparent.png"
        alt="New Link Technologies Bangalore Pvt. Ltd. - Connecting Values"
        width={currentDim.width}
        height={currentDim.height}
        priority
        className={cn("w-auto object-contain", currentDim.maxHeight)}
      />
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-xl inline-block"
      >
        {content}
      </Link>
    );
  }

  return content;
}
