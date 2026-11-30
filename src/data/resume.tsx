import { Icons } from "@/components/icons";
import { House, Briefcase } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Astro } from "@/components/ui/svgs/astro";

// Load content managed by Keystatic CMS
import profileData from "./content/profile.json";
import socialsData from "./content/socials.json";
import sectionsData from "./content/sections.json";
import workData from "./content/work.json";
import educationData from "./content/education.json";
import skillsData from "./content/skills.json";
import projectsData from "./content/projects.json";

const skillIconMap: Record<string, any> = {
  astro: Astro,
  react: ReactLight,
  "next.js": NextjsIconDark,
  nextjs: NextjsIconDark,
  typescript: Typescript,
  nodejs: Nodejs,
  "node.js": Nodejs,
  python: Python,
  go: Golang,
  golang: Golang,
  postgres: Postgresql,
  postgresql: Postgresql,
  docker: Docker,
  kubernetes: Kubernetes,
};

const mappedSkills = (skillsData?.items || []).map((skillName: string) => {
  const normalized = skillName.toLowerCase().trim();
  return {
    name: skillName,
    icon: skillIconMap[normalized] || null,
  };
});

const mappedProjects = (projectsData?.items || []).map((p: any) => ({
  title: p.title,
  href: p.websiteUrl || p.sourceUrl || "#",
  dates: p.dates || "",
  active: Boolean(p.active),
  description: p.description || "",
  technologies: p.technologies || [],
  links: [
    ...(p.websiteUrl
      ? [
          {
            type: "Website",
            href: p.websiteUrl,
            icon: <Icons.globe className="size-3" />,
          },
        ]
      : []),
    ...(p.sourceUrl
      ? [
          {
            type: "Source",
            href: p.sourceUrl,
            icon: <Icons.github className="size-3" />,
          },
        ]
      : []),
  ],
  image: p.image || "",
  video: p.video || "",
}));

const socialMap: Record<string, any> = {};

if (socialsData.youtube) {
  socialMap.Youtube = {
    name: "YouTube",
    url: socialsData.youtube,
    icon: Icons.youtube,
    navbar: true,
  };
}

if (socialsData.linkedin) {
  socialMap.LinkedIn = {
    name: "LinkedIn",
    url: socialsData.linkedin,
    icon: Icons.linkedin,
    navbar: true,
  };
}

if (socialsData.github) {
  socialMap.GitHub = {
    name: "GitHub",
    url: socialsData.github,
    icon: Icons.github,
    navbar: true,
  };
}

if (socialsData.email) {
  socialMap.email = {
    name: "Send Email",
    url: `mailto:${socialsData.email}`,
    icon: Icons.email,
    navbar: false,
  };
}

export const DATA = {
  name: profileData.name || "Andre Wahyu - ndrean-id",
  initials: profileData.initials || "AW",
  url: "https://ndrean-id.github.io",
  location: profileData.location || "Indonesia",
  locationLink: profileData.locationLink || "https://www.google.com/maps",
  description: profileData.description || "",
  summary: profileData.summary || "",
  avatarUrl: profileData.avatarUrl || "/picofme.webp",
  ogImage: "/og_image.png",

  sections: {
    about: {
      order: 1,
      enabled: true,
      heading: sectionsData.aboutHeading || "About",
    },
    work: {
      order: 2,
      enabled: Boolean(sectionsData.workEnabled),
      heading: sectionsData.workHeading || "Work Experience",
      presentLabel: "Present",
    },
    education: {
      order: 3,
      enabled: Boolean(sectionsData.educationEnabled),
      heading: sectionsData.educationHeading || "Education",
    },
    skills: {
      order: 4,
      enabled: Boolean(sectionsData.skillsEnabled),
      heading: sectionsData.skillsHeading || "Skills",
    },
    projects: {
      order: 5,
      enabled: Boolean(sectionsData.projectsEnabled),
      label: sectionsData.projectsLabel || "My Projects",
      heading: sectionsData.projectsHeading || "Check out my latest work",
      text:
        sectionsData.projectsText ||
        "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
    },
    photos: {
      order: 6,
      enabled: false,
      heading: "My Recent Travels",
    },
    hackathons: {
      order: 7,
      enabled: false,
      label: "Hackathons",
      heading: "I like building things",
      text: "",
    },
    contact: {
      order: 8,
      enabled: Boolean(sectionsData.contactEnabled),
      label: "Contact",
      heading: sectionsData.contactHeading || "Get in Touch",
      text:
        sectionsData.contactText ||
        "Want to chat? Just shoot me an email or connect on LinkedIn and I'll respond whenever I can.",
    },
  },

  photos: [],
  skills: mappedSkills,
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/portofolio", icon: Briefcase, label: "Portofolio" },
  ],
  contact: {
    email: socialsData.email || "",
    tel: socialsData.tel || "",
    social: socialMap,
  },
  work: (workData?.items || []).map((w: any) => ({
    ...w,
    end: w.end ? w.end : undefined,
  })),
  education: educationData?.items || [],
  projects: mappedProjects,
  hackathons: [],
};
