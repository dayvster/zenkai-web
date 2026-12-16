import { For } from "solid-js";

// Shown on the home page and given to search engines as an FAQPage, so the answers can
// appear for questions people actually search for. Keep each answer plain text.
export const faqs = [
  {
    q: "Is Zenkai free?",
    a: "Yes. Zenkai is free and open source under the GPL-3.0 licence. There is no account, no subscription and no telemetry.",
  },
  {
    q: "Which platforms does Zenkai run on?",
    a: "Linux on X11 and Wayland (KDE Plasma, Hyprland, Sway, GNOME and others), Windows and macOS. Linux releases come as an AppImage, a .deb, an Arch package and a tarball; macOS and Windows builds are on the GitHub releases page, and every platform can build from source.",
  },
  {
    q: "Does window switching work on Wayland?",
    a: "Yes. Zenkai switches, snaps and moves windows on KDE Plasma, Hyprland and Sway, as well as on X11, Windows and macOS. Wayland doesn't let apps see each other's windows, so every compositor needs its own integration: GNOME on Wayland isn't supported yet and shows a message instead.",
  },
  {
    q: "Do I need an account?",
    a: "No. There's no account, no sign-in and no Pro plan. Download it, bind it to a key and every feature is there.",
  },
  {
    q: "How fast is it, and how much memory does it use?",
    a: "On a typical Linux desktop it paints its first frame in about 30 ms and lists your apps in about 90 ms, using around 34 MB of its own memory. It's native code, written in Zig with Qt6, so there's no Electron or runtime to start. Run zenkai --benchmark-startup to measure it on your machine.",
  },
  {
    q: "Is Zenkai an alternative to Raycast, Alfred or PowerToys Run?",
    a: "It follows the same idea of one search bar with actions on every result, but it is free, open source and also runs on Linux. It replaces rofi, wofi, fuzzel or KRunner too, without scripts to glue together.",
  },
  {
    q: "How do I install Zenkai?",
    a: "On Arch Linux, install zenkai-bin from the AUR. On other systems, download a release from GitHub, or build it from source with Zig and Qt 6.",
  },
  {
    q: "How do I open it with a hotkey?",
    a: "Bind the zenkai command to a key in your desktop's shortcut settings. The hotkey guide in the docs covers KDE Plasma, Hyprland, Sway, i3, GNOME, Windows and macOS.",
  },
  {
    q: "Can I use it in my rofi or dmenu scripts?",
    a: "Yes. zenkai --dmenu reads lines from stdin and prints the one you pick, with --prompt for the prompt text and optional icons per line, so most scripts only need the command swapped.",
  },
  {
    q: "Is my clipboard history private?",
    a: "It stays on your machine, and copies that password managers mark as secret, such as from KeePassXC or KDE Wallet, are never recorded. Clipboard history needs the optional background service and is Linux-only for now.",
  },
  {
    q: "Can I extend Zenkai with plugins?",
    a: "Yes. Plugins are written in Lua 5.4 and add their own search prefixes, results and actions. Zenkai ships with plugins for a calculator, unit conversion, quicklinks, snippets, emoji and browser tabs.",
  },
  {
    q: "Can I change how it looks?",
    a: "Yes. It ships with 65+ themes, and the settings window previews them live along with opacity, corner radius and text size.",
  },
  {
    q: "Does Zenkai stay running in the background?",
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

export const FaqSection = () => (
  <div>
    {/* <details> keeps every answer in the HTML for search engines while it's collapsed. */}
    <div class="flex flex-col gap-3">
      <For each={faqs}>
        {(f) => (
          <details class="group rounded-lg border border-border-primary-muted open:border-primary/60 transition-colors">
            <summary class="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 px-5 py-4 text-white font-bold hover:text-primary transition-colors">
              <h3>{f.q}</h3>
              <span
                class="shrink-0 w-6 h-6 rounded-full border border-border-100 flex items-center justify-center text-primary transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p class="px-5 pb-5 -mt-1 text-sm text-fg leading-relaxed">{f.a}</p>
          </details>
        )}
      </For>
    </div>
  </div>
);
