"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language-context";

const ContactSection = () => {
  const { isFa } = useLanguage();
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        <>
          {isFa ? <>بیایید با هم <br /> همکاری کنیم</> : <>LET&apos;S WORK <br /> TOGETHER</>}
        </>} />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="min-w-7xl bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">{isFa ? "درخواست همکاری" : "Project Enquiry"}</CardTitle>
            <CardDescription>
              {isFa
                ? "اطلاعاتت و توضیح کوتاهی از پروژه را وارد کن؛ یک پیام آماده در گفت‌وگوی تلگرام من باز می‌شود."
                : "Share your details and a short project brief. A pre-filled message will open in my Telegram chat."}{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={config.social.telegram}
                className="rounded-lg font-semibold text-foreground underline underline-offset-4"
              >
                {isFa ? "یا مستقیم در تلگرام پیام بده." : "Or message me directly on Telegram."}
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
