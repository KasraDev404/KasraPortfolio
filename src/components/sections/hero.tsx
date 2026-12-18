import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub } from "react-icons/si";
import { useLanguage } from "@/contexts/language-context";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { isFa } = useLanguage();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {isFa ? "سلام، من هستم" : "Hi, I am"}
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <div className="kasra-cat-brand mb-2 ml-1 flex w-fit flex-col items-center" aria-label="A playful cat tapping the Kasra name">
                  <span className="kasra-cat-face text-5xl md:text-6xl" role="img" aria-label="cat">🐱</span>
                  <span className="kasra-cat-paws -mt-2 flex gap-7 text-2xl" aria-hidden="true">
                    <span>🐾</span><span>🐾</span>
                  </span>
                </div>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                        "font-bold text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      <span className="block text-[0.78em] leading-[0.82]">Kasra</span>
                      <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-[0.48em] leading-none tracking-[0.18em] text-transparent">Dev</span>
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    theres something waiting for you in devtools
                  </TooltipContent>
                </Tooltip>
              </Blur>
              {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {isFa ? "طراح و توسعه‌دهنده خلاق وب" : config.tagline}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link href="#contact" className="flex-1">
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={24} />
                    <p>{isFa ? "دریافت رزومه" : "Request Resume"}</p>
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3">
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Link href={"#contact"}>
                      <Button
                        variant={"outline"}
                        className="block w-full overflow-hidden"
                      >
                        {isFa ? "همکاری با من" : "Hire Me"}
                      </Button>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>pls 🥹 🙏</p>
                  </TooltipContent>
                </Tooltip>
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link href={config.social.linkedin} target="_blank" className="cursor-can-hover">
                    <Button variant={"outline"} aria-label="LinkedIn"><Linkedin size={22} /></Button>
                  </Link>
                  <Link href={config.social.telegram} target="_blank" className="cursor-can-hover">
                    <Button variant={"outline"} aria-label="Telegram">Tg</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-[3] col-span-1 flex items-center justify-center px-4 py-8 md:px-8">
          <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center">
            <div className="absolute h-[min(72vw,520px)] w-[min(72vw,520px)] rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="relative flex h-[300px] w-[min(88vw,390px)] items-end justify-center overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/[0.12] via-white/[0.04] to-cyan-400/[0.08] shadow-[0_30px_100px_rgba(0,0,0,.4)] backdrop-blur-sm md:h-[min(48vw,560px)] md:w-[min(42vw,500px)] md:rounded-[2.5rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/branding/kasra-avatar.webp" alt="KasraDev portrait" className="h-full w-full object-contain object-bottom scale-[1.04] drop-shadow-2xl" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/30 to-transparent" />
            </div>
            <span className="absolute -bottom-4 right-2 rounded-full border border-white/15 bg-background/85 px-4 py-2 text-xs tracking-[0.25em] text-foreground shadow-xl backdrop-blur md:right-8">KASRADEV</span>
            <span className="absolute left-0 top-8 rounded-full border border-cyan-300/20 bg-background/80 px-3 py-2 text-xs text-cyan-200 shadow-xl backdrop-blur md:-left-3 md:top-16">WEB DESIGN · DEVELOPMENT</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
