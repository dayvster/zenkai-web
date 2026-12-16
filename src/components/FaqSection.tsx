import { For } from "solid-js";

// The /faq page, also given to search engines as an FAQPage so the answers can appear for
// questions people actually search for. Keep each answer plain text.
type Faq = { group: string; q: string; a: string; more?: { href: string; label: string } };

export const groups = [
  { id: "basics", title: "The basics" },
  { id: "setup", title: "Getting set up" },
  { id: "using", title: "Using it" },
  { id: "hood", title: "Under the hood" },
];

export const faqs: Faq[] = [
  {
    group: "basics",
    q: "Is Zenkai free?",
    a: "Yes. Zenkai is free and open source under the GPL-3.0 licence. There is no account, no subscription and no telemetry.",
  },
  {
    group: "basics",
    q: "Which platforms does Zenkai run on?",
    more: { href: "/docs/installation", label: "Installation" },
    a: "Linux on X11 and Wayland (KDE Plasma, Hyprland, Sway, GNOME and others), Windows and macOS. Linux releases come as an AppImage, a .deb, an Arch package and a tarball; macOS and Windows builds are on the GitHub releases page, and every platform can build from source.",
  },
  {
    group: "using",
    q: "Does window switching work on Wayland?",
    more: { href: "/docs/window-switcher", label: "Window switcher" },
    a: "Yes. Zenkai switches, snaps and moves windows on KDE Plasma, Hyprland and Sway, as well as on X11, Windows and macOS. Wayland doesn't let apps see each other's windows, so every compositor needs its own integration: GNOME on Wayland isn't supported yet and shows a message instead.",
  },
  {
    group: "basics",
    q: "Do I need an account?",
    a: "No. There's no account, no sign-in and no Pro plan. Download it, bind it to a key and every feature is there.",
  },
  {
    group: "hood",
    q: "How fast is it, and how much memory does it use?",
    a: "On a typical Linux desktop it paints its first frame in about 30 ms and lists your apps in about 90 ms, using around 34 MB of its own memory. It's native code, written in Zig with Qt6, so there's no Electron or runtime to start. Run zenkai --benchmark-startup to measure it on your machine.",
  },
  {
    group: "basics",
    q: "Is Zenkai an alternative to Raycast, Alfred or PowerToys Run?",
    more: { href: "/switching", label: "Switching guide" },
    a: "It follows the same idea of one search bar with actions on every result, but it is free, open source and also runs on Linux. It replaces rofi, wofi, fuzzel or KRunner too, without scripts to glue together.",
  },
  {
    group: "setup",
    q: "How do I install Zenkai?",
    more: { href: "/docs/installation", label: "Installation" },
    a: "On Arch Linux, install zenkai-bin from the AUR. On other systems, download a release from GitHub, or build it from source with Zig and Qt 6.",
  },
  {
    group: "setup",
    q: "How do I open it with a hotkey?",
    more: { href: "/docs/hotkeys", label: "Hotkey setup" },
    a: "Bind the zenkai command to a key in your desktop's shortcut settings. The hotkey guide in the docs covers KDE Plasma, Hyprland, Sway, i3, GNOME, Windows and macOS.",
  },
  {
    group: "using",
    q: "Can I use it in my rofi or dmenu scripts?",
    more: { href: "/docs/cli", label: "CLI flags" },
    a: "Yes. zenkai --dmenu reads lines from stdin and prints the one you pick, with --prompt for the prompt text and optional icons per line, so most scripts only need the command swapped.",
  },
  {
    group: "using",
    q: "Is my clipboard history private?",
    more: { href: "/docs/background-service", label: "Background service" },
    a: "It stays on your machine, and copies that password managers mark as secret, such as from KeePassXC or KDE Wallet, are never recorded. Clipboard history needs the optional background service and is Linux-only for now.",
  },
  {
    group: "using",
    q: "Can I extend Zenkai with plugins?",
    more: { href: "/docs/first-plugin", label: "Your first plugin" },
    a: "Yes. Plugins are written in Lua 5.4 and add their own search prefixes, results and actions. Zenkai ships with plugins for a calculator, unit conversion, quicklinks, snippets, emoji and browser tabs.",
  },
  {
    group: "setup",
    q: "Can I change how it looks?",
    more: { href: "/docs/themes", label: "Themes" },
    a: "Yes. It ships with 65+ themes, and the settings window previews them live along with opacity, corner radius and text size.",
  },
  {
    group: "hood",
    q: "Does Zenkai stay running in the background?",
    more: { href: "/docs/background-service", label: "Background service" },
    a: "Not by default: it starts when you press its hotkey and exits when you're done. On Linux you can opt into a background service that opens instantly and keeps a clipboard history.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// One question, collapsed until clicked. <details> keeps every answer in the HTML for search
// engines while it's closed.
const Question = (props: { faq: Faq; n: number }) => (
  <details class="faq group rounded-xl border border-border-100/60 bg-base-500/40 open:bg-base-400/40 open:border-primary/50 hover:border-primary/40 transition-colors">
    <summary class="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center gap-4 px-5 sm:px-6 py-5">
      <span class="shrink-0 font-mono text-xs text-primary/70 group-open:text-primary w-6">
        {String(props.n).padStart(2, "0")}
      </span>
      <h3 class="flex-1 text-base sm:text-lg font-bold text-white group-hover:text-primary group-open:text-primary transition-colors">
        {props.faq.q}
      </h3>
      <span
        class="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform duration-300 group-open:rotate-45 group-open:bg-primary group-open:text-black"
        aria-hidden="true"
      >
        <svg viewBox="0 0 16 16" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <path d="M8 3v10M3 8h10" />
        </svg>
      </span>
    </summary>
    <div class="faq-answer pl-15 sm:pl-16 pr-6 sm:pr-14 pb-6">
      <p class="text-fg leading-relaxed">{props.faq.a}</p>
      {props.faq.more && (
        <a href={props.faq.more.href} class="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-primary hover:underline">
          {props.faq.more.label} →
        </a>
      )}
    </div>
  </details>
);

// Questions in the order the page shows them, for their numbers.
const ordered = groups.flatMap((g) => faqs.filter((f) => f.group === g.id));

export const FaqSection = () => {
  return (
    <div class="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-12">
      <nav class="hidden lg:block">
        <div class="sticky top-24 flex flex-col gap-1">
          <For each={groups}>
            {(g) => (
              <a href={`#${g.id}`} class="text-sm text-fg hover:text-primary hover:bg-base-400/50 rounded-md px-3 py-1.5 transition-colors">
                {g.title}
              </a>
            )}
          </For>
        </div>
      </nav>
      <div class="flex flex-col gap-12">
        <For each={groups}>
          {(g) => (
            <section id={g.id} class="scroll-mt-24">
              <h2 class="text-xs font-semibold uppercase tracking-widest text-primary-100 mb-4">{g.title}</h2>
              <div class="flex flex-col gap-3">
                <For each={faqs.filter((f) => f.group === g.id)}>{(f) => <Question faq={f} n={ordered.indexOf(f) + 1} />}</For>
              </div>
            </section>
          )}
        </For>
      </div>
    </div>
  );
};
