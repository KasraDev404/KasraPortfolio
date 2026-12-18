"use client";

import { ChevronRight, Send } from "lucide-react";
import React from "react";
import { z } from "zod";
import { useLanguage } from "@/contexts/language-context";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { Button } from "./ui/button";
import { useToast } from "./ui/use-toast";

type Field = "fullName" | "email" | "message";
type FieldErrors = Partial<Record<Field, string>>;

const createSchema = (isFa: boolean) =>
  z.object({
    fullName: z.string().trim().min(2, isFa ? "نام باید حداقل ۲ کاراکتر باشد." : "Name must be at least 2 characters."),
    email: z.string().trim().email(isFa ? "لطفاً ایمیل معتبری وارد کن." : "Please enter a valid email address."),
    message: z.string().trim().min(10, isFa ? "توضیحات پروژه باید حداقل ۱۰ کاراکتر باشد." : "Project details must be at least 10 characters."),
  });

export default function ContactForm() {
  const { isFa } = useLanguage();
  const { toast } = useToast();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [telegramDraftUrl, setTelegramDraftUrl] = React.useState<string | null>(null);

  const clearError = (field: Field) => {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setTelegramDraftUrl(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setTelegramDraftUrl(null);

    const result = createSchema(isFa).safeParse({ fullName, email, message });
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === "fullName" || field === "email" || field === "message") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    const text = isFa
      ? ["سلام کسری، برای همکاری در یک پروژه پیام می‌دهم.", "", `نام: ${result.data.fullName}`, `ایمیل: ${result.data.email}`, "", "توضیحات پروژه:", result.data.message].join("\n")
      : ["Hi Kasra, I’d like to discuss a project with you.", "", `Name: ${result.data.fullName}`, `Email: ${result.data.email}`, "", "Project details:", result.data.message].join("\n");

    // Telegram opens a pre-filled draft; the visitor must press Send there.
    const telegramUrl = new URL(config.social.telegram);
    telegramUrl.searchParams.set("text", text);
    const draftUrl = telegramUrl.toString();
    setTelegramDraftUrl(draftUrl);
    window.open(draftUrl, "_blank", "noopener,noreferrer");

    toast({
      title: isFa ? "پیش‌نویس پیام آماده است" : "Your message draft is ready",
      description: isFa
        ? "تلگرام با پیام آماده باز می‌شود؛ برای ارسال نهایی، دکمه ارسال را در تلگرام بزن. اگر باز نشد، از لینک زیر استفاده کن."
        : "Telegram opens with your message ready. Press Send in Telegram to deliver it. If it did not open, use the link below.",
      variant: "default",
      className: cn("top-0 mx-auto flex fixed md:top-4 md:right-4"),
    });
  };

  return (
    <form className="w-full mx-auto sm:mt-4" onSubmit={handleSubmit}>
      <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-x-2 md:space-y-0">
        <LabelInputContainer>
          <Label htmlFor="fullname">{isFa ? "نام و نام خانوادگی" : "Full name"}</Label>
          <Input id="fullname" name="fullName" autoComplete="name" placeholder={isFa ? "نام شما" : "Your name"} type="text" value={fullName} onChange={(e) => { setFullName(e.target.value); clearError("fullName"); }} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "fullname-error" : undefined} />
          {errors.fullName && <p id="fullname-error" className="text-sm text-red-500">{errors.fullName}</p>}
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">{isFa ? "آدرس ایمیل" : "Email address"}</Label>
          <Input id="email" name="email" autoComplete="email" placeholder="you@example.com" type="email" value={email} onChange={(e) => { setEmail(e.target.value); clearError("email"); }} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <p id="email-error" className="text-sm text-red-500">{errors.email}</p>}
        </LabelInputContainer>
      </div>

      <div className="mb-4 grid w-full gap-1.5">
        <Label htmlFor="content">{isFa ? "درباره پروژه و نوع همکاری" : "Project and collaboration details"}</Label>
        <Textarea id="content" name="message" placeholder={isFa ? "درباره پروژه، نیازها و زمان‌بندی موردنظرت بنویس..." : "Tell me about the project, what you need, and your expected timeline..."} value={message} onChange={(e) => { setMessage(e.target.value); clearError("message"); }} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && <p id="message-error" className="text-sm text-red-500">{errors.message}</p>}
        <p className="text-sm text-muted-foreground">
          {isFa ? "اطلاعات فقط در پیش‌نویس تلگرام قرار می‌گیرد و بدون اقدام تو ارسال نمی‌شود." : "Your details are added to a Telegram draft and are not sent until you press Send."}
        </p>
      </div>

      <Button type="submit" className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:from-zinc-900 dark:to-zinc-900 dark:bg-zinc-800">
        <span className="flex items-center justify-center"><Send className="mr-2 h-4 w-4" />{isFa ? "ادامه و ارسال در تلگرام" : "Continue to Telegram"}<ChevronRight className="ml-3 h-4 w-4" /></span>
        <BottomGradient />
      </Button>

      {telegramDraftUrl && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {isFa ? "تلگرام باز نشد؟ " : "Telegram did not open? "}
          <a href={telegramDraftUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline underline-offset-4">
            {isFa ? "باز کردن پیش‌نویس پیام" : "Open your Telegram draft"}
          </a>
        </p>
      )}
    </form>
  );
}

function LabelInputContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex w-full flex-col space-y-2", className)}>{children}</div>;
}

function BottomGradient() {
  return (
    <>
      <span className="group-hover/btn:opacity-100 absolute inset-x-0 -bottom-px block h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition duration-500" />
      <span className="group-hover/btn:opacity-100 absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-0 blur-sm transition duration-500" />
    </>
  );
}
