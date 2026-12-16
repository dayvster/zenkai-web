import MainLayout from "@/layouts/MainLayout";
import Seo, { pageUrl, SITE_URL } from "~/components/Seo";
import { Card } from "~/components/Card";

// Mirrors ROADMAP.md in the zenkai repository; keep the two in step.
type Status = "done" | "in-progress" | "planned";

type Item = {
  title: string;
  desc?: string;
  status?: Status;
};

type Section = {
  section: string;
  intro?: string;
  items: Item[];
};

const roadmap: Section[] = [
  {
    section: "In progress",
    items: [
      {
        title: "Performance pass",
        desc: "Faster startup, faster search and less memory.",
        status: "in-progress",
      },
    ],
  },
  {
    section: "v1.8",
    intro: "The latest release: download it from the home page or install it from the AUR.",
    items: [
      {
        title: "System commands",
        desc: "Lock, sleep, log out, restart, shut down and empty trash in the main search, with keywords like reboot, power off and recycle bin. Works on Windows, macOS and every Linux desktop, whatever the distribution or init system. Commands that end your session ask for a second Enter.",
        status: "done",
      },
      {
        title: "Paste from clipboard history",
        desc: "Enter on a clip: entry pastes it straight into the window you came from. Uses wtype, ydotool or xdotool, whichever fits your desktop.",
        status: "done",
      },
      {
        title: "Aliases",
        desc: "A short keyword that runs an app or system command. Add one from the actions menu (Ctrl+K).",
        status: "done",
      },
      {
        title: "Favourites",
        desc: "Pinned to the top of an empty search, in the order you added them.",
        status: "done",
      },
      {
        title: "Web search fallback",
        desc: "\"Search the web for ...\" when nothing matches, with a choice of search engine.",
        status: "done",
      },
      {
        title: "Plugin views",
        desc: "Plugins can open sub-lists, detail views with Markdown, grids for emoji, colours and images, and forms with text, dropdown and checkbox fields, plus toasts for short messages.",
        status: "done",
      },
      {
        title: "Plugin install command",
        desc: "zenkai --install, --search, --update and --uninstall, with every file checked against its SHA-256 before it is installed.",
        status: "done",
      },
      {
        title: "Safer plugins",
        desc: "The plugin time limit can no longer be escaped, and calls into Zenkai are capped per hook, so a broken plugin can't hang the launcher.",
        status: "done",
      },
      {
        title: "Crash-safe installs and caches",
        desc: "Reinstalling a plugin keeps the old copy until the new one is in place, and the app cache and launch counts are written atomically.",
        status: "done",
      },
      {
        title: "Icons in dmenu mode",
        desc: "Scripts can give each line an icon name or image path.",
        status: "done",
      },
      {
        title: "Ready-made builds for every platform",
        desc: "Each release now ships a Linux AppImage, .deb, Arch package and tarball, a Windows zip and a macOS app, built by GitHub Actions with SHA-256 checksums.",
        status: "done",
      },
      {
        title: "GPL-3.0 licence",
        desc: "Zenkai is free software under the GNU General Public License, version 3.",
        status: "done",
      },
      {
        title: "Pure Zig codebase",
        desc: "No Python or C++ left in the repository, which also makes the Windows build simpler.",
        status: "done",
      },
    ],
  },
  {
    section: "v1.7",
    items: [
      {
        title: "Optional background service with a toggle command",
        desc: "Zenkai starts a new process on every launch, and that stays the default. Anyone who wants it can opt into a resident service (zenkai --service) that a hotkey shows and hides (zenkai --toggle): it opens without a startup and keeps the app list and plugins loaded. Linux first.",
        status: "done",
      },
      {
        title: "Clipboard history",
        desc: "Search, pin and copy back past copies with clip:. Needs the background service; passwords marked secret by password managers are never recorded.",
        status: "done",
      },
      {
        title: "dmenu mode",
        desc: "Read entries from stdin and print the chosen one, so scripts can use Zenkai as a picker (--dmenu, --prompt).",
        status: "done",
      },
    ],
  },
  {
    section: "v1.6",
    items: [
      {
        title: "Settings window",
        desc: "Appearance with a live preview, themes, plugins, opacity, corner radius and text sizes.",
        status: "done",
      },
      { title: "Ember theme", status: "done" },
      { title: "Bottom bar with borderless shortcuts and line icons", status: "done" },
      { title: "Developer toolbox plugin (dev:) and api.now for plugins", status: "done" },
      { title: "Square app icon, used by the AUR packages", status: "done" },
      {
        title: "Source-built zenkai package on the AUR",
        desc: "Next to zenkai-bin, which installs the prebuilt release.",
        status: "done",
      },
    ],
  },
  {
    section: "Root search",
    items: [
      { title: "More fallback commands", desc: "Such as plugins that offer themselves when nothing matches." },
      { title: "Ranking by use for plugin results", desc: "Not only for apps." },
      { title: "Global hotkeys per command", desc: "Needs the optional background service." },
    ],
  },
  {
    section: "Plugins",
    items: [
      {
        title: "A public plugin index",
        desc: "A shared list of community plugins that zenkai --install reads by default.",
      },
    ],
  },
  {
    section: "Later",
    items: [
      {
        title: "Snippets that type themselves",
        desc: "Into other apps when you type their keyword. On Wayland this needs a virtual keyboard tool such as wtype or ydotool.",
      },
      { title: "Indexed file search", desc: "Instead of walking folders at query time." },
      { title: "Calculator history" },
      { title: "Emoji skin tones" },
      {
        title: "Window placement through layer-shell on Wayland",
        desc: "So compositors like KWin stop placing the launcher in the top-left corner.",
      },
    ],
  },
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Roadmap() {
  return (
    <MainLayout>
      <Seo
        title="Roadmap"
        description="What's new and next in Zenkai: system commands, paste from clipboard history, aliases, favourites, plugin views and builds for Linux, Windows and macOS."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Zenkai", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Roadmap", item: pageUrl("/roadmap") },
          ],
        }}
      />
      <div class="px-4 sm:px-6 py-12 sm:py-20 max-w-4xl mx-auto w-full">
        <div class="text-center mb-10">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            <span class="text-primary">Roadmap</span>
          </h1>
          <p class="text-fg text-lg max-w-2xl mx-auto">
            Where Zenkai is heading, roughly in order. Nothing here has a date, and the order can change.
          </p>
        </div>

        <nav class="flex flex-wrap justify-center gap-2 mb-16">
          {roadmap.map((section) => (
            <a
              href={`#${slug(section.section)}`}
              class="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-border-100 text-fg hover:border-primary hover:text-primary transition-colors"
            >
              {section.section}
            </a>
          ))}
        </nav>

        {roadmap.map((section) => (
          <div class="mb-14 scroll-mt-24" id={slug(section.section)}>
            <h2 class="text-2xl sm:text-3xl font-black text-white mb-3 flex items-center gap-3">
              <span class="w-1.5 h-8 bg-primary rounded-full" />
              {section.section}
            </h2>
            {section.intro && <p class="text-sm text-muted mb-6">{section.intro}</p>}
            <Card class="p-2 sm:p-3 flex flex-col mt-6">
              {section.items.map((item) => (
                <div class="flex items-start gap-4 px-3 sm:px-4 py-4 border-b border-border-100 last:border-b-0">
                  {item.status === "done" ? (
                    <span class="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center" title="Done">
                      <svg viewBox="0 0 16 16" class="w-3 h-3" fill="none" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5l3 3 6-7" />
                      </svg>
                      <span class="sr-only">Done:</span>
                    </span>
                  ) : item.status === "in-progress" ? (
                    <span class="shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center" title="In progress">
                      <span class="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span class="sr-only">In progress:</span>
                    </span>
                  ) : (
                    <span class="shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 border-base-50" title="Planned">
                      <span class="sr-only">Planned:</span>
                    </span>
                  )}
                  <div class="flex-1 min-w-0">
                    <h3 class={`text-base font-bold ${item.status === "done" ? "text-fg" : "text-white"}`}>{item.title}</h3>
                    {item.desc && <p class="text-sm text-muted leading-relaxed mt-1">{item.desc}</p>}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Card class="flex flex-col gap-4 py-10 px-6 text-center">
          <h2 class="text-2xl text-white font-bold">Want something on this list?</h2>
          <p class="max-w-lg mx-auto text-muted">
            Ideas and pull requests are welcome. Open an issue to suggest a feature, or read the contributing guide to
            pick one up.
          </p>
          <div class="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://github.com/dayvster/zenkai/issues" target="_blank" class="text-primary hover:underline">
              Open an issue
            </a>
            <a href="https://github.com/dayvster/zenkai/blob/main/CONTRIBUTING.md" target="_blank" class="text-primary hover:underline">
              Contributing guide
            </a>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
