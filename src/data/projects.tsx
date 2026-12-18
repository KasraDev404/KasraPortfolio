import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const PROJECT_SKILLS = {
  wordpress: { title: "WordPress", bg: "#21759b", fg: "white", icon: <span className="font-bold">W</span> },
  woocommerce: { title: "WooCommerce", bg: "#96588a", fg: "white", icon: <span className="font-bold">WOO</span> },
  php: { title: "PHP", bg: "#777bb4", fg: "white", icon: <span className="font-bold">PHP</span> },
  elementor: { title: "Elementor", bg: "#92003b", fg: "white", icon: <span className="font-bold">E</span> },
};

const ProjectsLinks = ({ live }: { live?: string }) => (
  <div className="my-3 mb-8 flex flex-col items-center justify-start gap-3 md:flex-row">
    {live && live !== "#" && (
      <Link className="flex gap-2 font-mono underline" rel="noopener" target="_blank" href={live}>
        <Button variant="default" size="sm">
          Visit Website
          <ArrowUpRight className="ml-3 h-5 w-5" />
        </Button>
      </Link>
    )}
  </div>
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "kingbattery",
    category: "E-commerce · Mobile Batteries & Accessories",
    title: "KING BATTERY",
    src: "/assets/projects-screenshots/kasradev/kingbattery.svg",
    screenshots: ["/assets/projects-screenshots/kasradev/kingbattery.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.wordpress, PROJECT_SKILLS.woocommerce, PROJECT_SKILLS.elementor],
      backend: [PROJECT_SKILLS.php],
    },
    live: "https://kingbattery.ir",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          An online store focused on mobile phone batteries and mobile accessories.
        </TypographyP>
        <TypographyP className="font-mono">
          KING BATTERY brings phone batteries, chargers, cables, handsfree products, power banks, and related mobile accessories into one product-focused shopping experience. The store is designed to help visitors browse products and find the accessories they need.
        </TypographyP>
        <ProjectsLinks live="https://kingbattery.ir" />
        <TypographyH3 className="my-4 mt-8">Store experience</TypographyH3>
        <p className="mb-2 font-mono">
          The project centers on clear product presentation, category-based discovery, and a straightforward WooCommerce shopping flow for mobile accessories.
        </p>
        <SlideShow images={["/assets/projects-screenshots/kasradev/kingbattery.svg"]} />
      </div>
    ),
  },
  {
    id: "mrxshop",
    category: "E-commerce · Mobile Replacement Parts",
    title: "MRX SHOP",
    src: "/assets/projects-screenshots/kasradev/mrxshop.svg",
    screenshots: ["/assets/projects-screenshots/kasradev/mrxshop.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.wordpress, PROJECT_SKILLS.woocommerce],
      backend: [PROJECT_SKILLS.php],
    },
    live: "https://mrxshop.ir",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          An e-commerce website for mobile phone replacement parts and repair components.
        </TypographyP>
        <TypographyP className="font-mono">
          MRX SHOP focuses on mobile replacement parts, with a product-led store experience for visitors looking for components used in phone repair and maintenance.
        </TypographyP>
        <ProjectsLinks live="https://mrxshop.ir" />
        <TypographyH3 className="my-4 mt-8">Product discovery</TypographyH3>
        <p className="mb-2 font-mono">
          The store is organized around browsing mobile parts and finding relevant products through clear categories and product information.
        </p>
        <SlideShow images={["/assets/projects-screenshots/kasradev/mrxshop.svg"]} />
      </div>
    ),
  },
  {
    id: "rahean",
    category: "Multi-page Website Theme",
    title: "RAHEAN",
    src: "/assets/projects-screenshots/kasradev/rahean.svg",
    screenshots: ["/assets/projects-screenshots/kasradev/rahean.svg"],
    skills: { frontend: [], backend: [] },
    live: "#",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          A multi-page website theme with connected navigation and a consistent interface.
        </TypographyP>
        <TypographyP className="font-mono">
          RAHEAN is a website-theme project focused on connecting the pages into one coherent experience. The work brings the separate page layouts together with consistent navigation and a responsive structure.
        </TypographyP>
        <TypographyH3 className="my-4 mt-8">A connected website experience</TypographyH3>
        <p className="mb-2 font-mono">
          The project is presented as a multi-page theme rather than a single landing page, with the aim of making the main sections and page-to-page navigation work as one website.
        </p>
        <SlideShow images={["/assets/projects-screenshots/kasradev/rahean.svg"]} />
      </div>
    ),
  },
];

export default projects;
