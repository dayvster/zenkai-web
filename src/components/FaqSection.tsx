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
    a: "Yes. Zenkai switches, snaps and moves windows on KDE Plasma, Hyprland and Sway, as well as on X11, Windows and macOS.",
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
    q: "Can I extend Zenkai with plugins?",
    a: "Yes. Plugins are written in Lua 5.4 and add their own search prefixes, results and actions. Zenkai ships with plugins for a calculator, unit conversion, quicklinks, snippets, emoji and browser tabs.",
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
    <span class="text-xs font-semibold uppercase tracking-widest text-primary-100">FAQ</span>
    <h2 class="text-2xl sm:text-4xl font-black text-white mt-2 mb-8">Questions people ask</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
      <For each={faqs}>
        {(f) => (
          <div>
            <h3 class="text-white font-bold mb-1.5">{f.q}</h3>
            <p class="text-sm text-fg leading-relaxed">{f.a}</p>
          </div>
        )}
      </For>
    </div>
  </div>
);
