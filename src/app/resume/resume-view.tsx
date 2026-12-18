"use client";

import Link from "next/link";
import { ArrowLeft, Send, FileText } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { config } from "@/data/config";

export default function ResumeView() {
  const { isFa } = useLanguage();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(99,102,241,0.16),transparent_58%)]" />
      <section className="relative w-full max-w-2xl rounded-3xl border border-border/70 bg-card/80 p-8 text-center shadow-2xl backdrop-blur-xl md:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background">
          <FileText className="h-8 w-8 text-foreground" />
        </div>
        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-muted-foreground">KASRADEV · RESUME</p>
        <h1 className="mb-4 font-display text-3xl font-bold md:text-5xl">
          {isFa ? "درخواست رزومه" : "Request my résumé"}
        </h1>
        <p className="mx-auto mb-8 max-w-lg leading-8 text-muted-foreground">
          {isFa
            ? "برای دریافت رزومه یا صحبت درباره فرصت همکاری، از طریق تلگرام پیام بده."
            : "Message me on Telegram to request my résumé or discuss a potential opportunity."}
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`${config.social.telegram}?text=${encodeURIComponent(isFa ? "سلام کسری، برای دریافت رزومه پیام می‌دهم." : "Hi Kasra, I’d like to request your résumé.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Send className="h-4 w-4" />
            {isFa ? "درخواست رزومه در تلگرام" : "Request résumé on Telegram"}
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
            {isFa ? "بازگشت به صفحه اصلی" : "Back to portfolio"}
          </Link>
        </div>
      </section>
    </main>
  );
}
