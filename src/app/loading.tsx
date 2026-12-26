import React from "react";
import { NewLinkChainAnimation } from "@/components/common/NewLinkChainAnimation";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-[#0B1F3A] flex items-center justify-center">
      <NewLinkChainAnimation variant="loader" />
    </div>
  );
}
