"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp SALEM GROUP INTERNATIONAL"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white font-semibold text-sm shadow-lg shadow-[#25D366]/35 hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
