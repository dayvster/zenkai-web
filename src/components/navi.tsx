export type NavItem = {
  label: string;
  href: string;
  icon?: string | HTMLElement;
}

export const NavItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: "home",
  },
  {
    label: "Features",
    href: "/features",
    icon: "features",
  },
  {
    label: "Switching",
    href: "/switching",
    icon: "switching",
  },
  {
    label: "Docs",
    href: "/docs",
    icon: "docs",
  },
  {
    label: "Roadmap",
    href: "/roadmap",
    icon: "roadmap",
  },
  {
    label: "FAQ",
    href: "/faq",
    icon: "faq",
  },
];


import { GitHub } from "./svgs/GitHub";

export const Navi = () => {
  const title = "Zenkai";
  const mainIcon = "";
  return <nav class="sticky top-0 z-50 backdrop-blur-sm bg-base/80 flex items-center gap-3 sm:gap-4 border-b border-border px-3 sm:px-6 py-3">
    <div class="flex items-center gap-2.5 sm:gap-5 text-[13px] sm:text-base min-w-0 overflow-x-auto [scrollbar-width:none]">
      <a href="/" class="font-bold text-primary transition-colors shrink-0">
        <img src="/imgs/logo.png" alt="Zenkai Logo" class="max-h-6" />
      </a>
      {NavItems.map((item) => {
        // The logo already links home, and the FAQ is in the footer, so both make room for the
        // other links on phones.
        const hideOnPhones = item.href === "/" || item.href === "/faq" ? "hidden sm:inline" : "";
        return <a href={item.href} class={`text-fg hover:text-primary transition-colors whitespace-nowrap ${hideOnPhones}`}>{item.label}</a>
      })}
    </div>
    <div class="ml-auto shrink-0">
      <a href="https://github.com/dayvster/zenkai" target="_blank" class="block text-fg hover:text-primary fill-white hover:fill-primary transition-all">
        <GitHub size={20} />
      </a>
    </div>
  </nav>
}