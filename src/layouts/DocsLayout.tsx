import { JSX } from "solid-js";
import { useLocation } from "@solidjs/router";
import MainLayout from "./MainLayout";
import Seo, { pageUrl, SITE_URL } from "~/components/Seo";

type Page = { label: string; href: string; title?: string; description: string };

// The sidebar, grouped by what you're trying to do, and each page's title and description for
// search engines.
const groups: { title: string; pages: Page[] }[] = [
  {
    title: "Getting started",
    pages: [
      { label: "Overview", href: "/docs", title: "Documentation", description: "How to install, use, configure and extend Zenkai, the keyboard-driven app launcher and window switcher built with Zig and Qt6." },
      { label: "Installation", href: "/docs/installation", description: "Install Zenkai from the AUR (zenkai-bin or zenkai), as an AppImage, .deb, tarball, Windows zip or macOS app, or build it from source with Zig." },
      { label: "Hotkey Setup", href: "/docs/hotkeys", description: "Bind Zenkai and its window switcher to a key in KDE Plasma, Hyprland, Sway, i3, GNOME, Windows and macOS." },
      { label: "Platform Support", href: "/docs/platforms", description: "Which Zenkai features work on Linux, Windows and macOS, and which release files each platform gets." },
    ],
  },
  {
    title: "Using Zenkai",
    pages: [
      { label: "Usage", href: "/docs/usage", description: "Start Zenkai and use its search bar: apps, windows, files, math and more, plus launch modes and the actions menu." },
      { label: "Keyboard Shortcuts", href: "/docs/shortcuts", description: "Every keyboard shortcut in Zenkai, for using the launcher without a mouse. Ctrl on Linux and Windows, ⌘ on macOS." },
      { label: "Window Switcher", href: "/docs/window-switcher", description: "Switch between open windows on KDE Plasma, Hyprland, Sway, X11, Windows and macOS, and snap them to halves, maximize or move them between displays." },
      { label: "Files & Previews", href: "/docs/files", description: "Browse folders, search filenames and preview files from Zenkai's search bar." },
      { label: "Built-in Tools", href: "/docs/built-in-tools", description: "The plugins that ship with Zenkai: calculator, unit and currency conversion, developer toolbox, quicklinks, snippets, an emoji picker, web search and more." },
      { label: "System Commands", href: "/docs/system-commands", description: "Lock, sleep, log out, restart, shut down and empty the trash from Zenkai's search, on Linux, Windows and macOS." },
      { label: "Background Service", href: "/docs/background-service", description: "Keep Zenkai running in the background so a hotkey shows it instantly, with clipboard history you can search, pin and paste back. Linux." },
      { label: "Browser Extension", href: "/docs/browser", description: "Search and switch browser tabs, history and bookmarks from Zenkai, in Firefox and Chromium-based browsers like Chrome, Brave, Edge and Vivaldi." },
    ],
  },
  {
    title: "Customising",
    pages: [
      { label: "Settings Window", href: "/docs/settings", description: "Set up Zenkai's theme, size, behaviour, animations and plugins in its settings window, with a live preview." },
      { label: "Aliases & Favourites", href: "/docs/aliases", description: "Pin apps and commands to the top of Zenkai's search, and give them short aliases, from the actions menu or shortcuts.conf." },
      { label: "Themes", href: "/docs/themes", description: "Browse Zenkai's built-in themes." },
      { label: "Configuration", href: "/docs/configuration", description: "Every setting in zenkai.conf, with its default, generated from Zenkai's source." },
      { label: "CLI Flags", href: "/docs/cli", description: "Every Zenkai command-line flag, generated from its source, plus dmenu mode for scripts." },
    ],
  },
  {
    title: "Plugins",
    pages: [
      { label: "Installing Plugins", href: "/docs/installing-plugins", description: "Install, update and remove Zenkai plugins from a plugin index with zenkai --install, and publish an index of your own." },
      { label: "Your First Plugin", href: "/docs/first-plugin", description: "A ten-minute tutorial: build a bookmarks plugin for Zenkai in Lua." },
      { label: "Writing Plugins", href: "/docs/plugins", description: "The reference for writing Zenkai plugins in Lua 5.4: directory layout, manifest.json, hooks, the API and the sandbox's limits." },
      { label: "Plugin Views", href: "/docs/plugin-views", description: "Give a Zenkai plugin its own screens: Markdown detail pages, lists with a detail pane, grids and forms, plus toasts." },
    ],
  },
  {
    title: "Troubleshooting",
    pages: [
      { label: "NVIDIA", href: "/docs/nvidia", description: "Environment variables that fix Qt 6 rendering issues with Zenkai on NVIDIA GPUs." },
    ],
  },
];

const pages = groups.flatMap((g) => g.pages);

const SidebarGroups = (props: { groups: typeof groups; current: string }) => (
  <div class="flex flex-col gap-5">
    {props.groups.map((g) => (
      <div class="flex flex-col gap-1">
        <p class="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted">{g.title}</p>
        {g.pages.map((p) => (
          <a
            href={p.href}
            aria-current={props.current === p.href ? "page" : undefined}
            class={`text-sm transition-colors py-1.5 px-3 rounded-md block ${
              props.current === p.href
                ? "text-white bg-primary/10 font-semibold"
                : "text-fg hover:text-primary hover:bg-base-400/50"
            }`}
          >
            {p.label}
          </a>
        ))}
      </div>
    ))}
  </div>
);

export type Props = {
  children: JSX.Element;
};

export const DocsLayout = (props: Props) => {
  const location = useLocation();
  const current = () => location.pathname.replace(/\/$/, "") || "/";
  const page = () => pages.find((p) => p.href === current()) ?? pages[0];

  return (
    <MainLayout>
      <Seo
        title={page().title ?? page().label}
        description={page().description}
        type="article"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Zenkai", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Docs", item: pageUrl("/docs") },
              ...(page().href === "/docs"
                ? []
                : [{ "@type": "ListItem", position: 3, name: page().label, item: pageUrl(page().href) }]),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: page().title ?? page().label,
            description: page().description,
            url: pageUrl(page().href),
            image: `${SITE_URL}/og-image.png`,
            inLanguage: "en",
            author: { "@type": "Person", name: "dayvster", url: "https://dayvster.com" },
            about: { "@type": "SoftwareApplication", name: "Zenkai", url: `${SITE_URL}/` },
          },
        ]}
      />
      <div class="px-4 sm:px-6 py-12 sm:py-20 max-w-6xl mx-auto">
        <div class="flex flex-col lg:flex-row gap-10">
          <nav class="lg:w-48 shrink-0" aria-label="Docs">
            {/* Phones get the page list folded away, so the page itself comes first. */}
            <details class="lg:hidden rounded-lg border border-border/80 bg-base-400/30">
              <summary class="cursor-pointer px-4 py-3 text-sm font-semibold text-white">
                Docs: {page().label}
              </summary>
              <div class="px-1 pb-3">
                <SidebarGroups groups={groups} current={current()} />
              </div>
            </details>
            <div class="hidden lg:block sticky top-20">
              <SidebarGroups groups={groups} current={current()} />
            </div>
          </nav>
          <div class="flex-1 min-w-0 text-fg text-sm leading-relaxed space-y-5 [&_h1]:text-3xl [&_h1]:font-black [&_h1]:text-white [&_h1]:mb-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:flex [&_h2]:items-center [&_h2]:gap-3 [&_h2]:before:block [&_h2]:before:w-1 [&_h2]:before:h-6 [&_h2]:before:bg-primary [&_h2]:before:rounded-full [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-3 [&_h4]:font-semibold [&_h4]:text-white [&_h4]:mt-6 [&_h4]:mb-2 [&_p]:text-fg [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:mb-4 [&_li]:text-fg [&_li]:leading-relaxed [&_a]:text-primary [&_a]:hover:underline [&_pre]:bg-[#111] [&_pre]:border [&_pre]:border-border/80 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:text-white [&_pre]:overflow-x-auto [&_pre]:mb-4 [&_code]:text-primary [&_table]:w-full [&_table]:text-sm [&_table]:mb-4 [&_th]:text-left [&_th]:py-2 [&_th]:pr-4 [&_th]:text-muted [&_th]:font-semibold [&_th]:border-b [&_th]:border-border [&_td]:py-2 [&_td]:pr-4 [&_td]:text-fg [&_td]:border-b [&_td]:border-border/50 [&_kbd]:text-white [&_kbd]:font-mono">
            {props.children}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default DocsLayout;
