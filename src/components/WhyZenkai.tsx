import { For } from "solid-js";
import { Card } from "./Card";
import { Window } from "./svgs/Window";
import { Keyboard } from "./svgs/Keyboard";
import { Globe } from "./svgs/Globe";
import { Bolt } from "./svgs/Bolt";
import { Palette } from "./svgs/Palette";
import { Code } from "./svgs/Code";
import { Rich } from "./Rich";

// The reasons to pick Zenkai over the launcher people already have. Each one is something
// most other launchers can't do, or only do on one platform or behind a paid plan.
const reasons = [
  {
    icon: Window,
    title: "Window switching that works on Wayland",
    desc: "Most Linux launchers can't even see your windows on Wayland. Zenkai lists, switches, snaps and moves them on KDE Plasma, Hyprland and Sway, and on X11, Windows and macOS too.",
    proof: "win: firefox → Enter",
  },
  {
    icon: Keyboard,
    title: "Actions on every result",
    desc: "Press Ctrl+K (⌘K on a Mac) on anything: snap a window to the left half, rename a file, copy its path, open your browser in a private window. The idea that made Raycast famous, on Linux and Windows too.",
    proof: "Ctrl+K → Left Half",
  },
  {
    icon: Globe,
    title: "One launcher on every computer",
    desc: "The same launcher, shortcuts, themes and plugins on Linux, Windows and macOS. Change machines, keep your muscle memory.",
    proof: "Linux · Windows · macOS",
  },
  {
    icon: Code,
    title: "Your browser, without the browser",
    desc: "Jump to an open tab, dig up a page from your history or open a bookmark, in Firefox, Chrome, Brave, Edge and Vivaldi. On Linux for now, through a small browser extension.",
    proof: "tab: github",
  },
  {
    icon: Bolt,
    title: "Fast enough to feel instant",
    desc: "On screen in about 30 ms, using around 34 MB. It's native code, written in Zig with Qt6, with no Electron and no runtime to start.",
    proof: "~30 ms first paint",
  },
  {
    icon: Palette,
    title: "Free. Really free.",
    desc: "**No account, no sign-in**, no telemetry, no Pro plan. Every feature is in the box, the code is GPL-3.0, and 65+ themes and Lua plugins make it yours.",
    proof: "GPL-3.0 · no sign-in",
  },
];

export const WhyZenkai = () => (
  <div>
    <span class="text-xs font-semibold uppercase tracking-widest text-primary-100">Why Zenkai</span>
    <h2 class="text-2xl sm:text-4xl font-black text-white mt-2 mb-3">
      What other launchers <span class="text-primary">can't do</span>
    </h2>
    <p class="text-fg max-w-2xl mb-8">
      Plenty of launchers open apps. Zenkai runs your whole desktop from the keyboard: windows, files, tabs and actions,
      on every operating system you use.
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <For each={reasons}>
        {(r) => {
          const Icon = r.icon;
          return (
            <Card class="p-5 sm:p-6 flex flex-col gap-3 transition-colors hover:border-primary/60">
              <span class="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Icon size={20} />
              </span>
              <h3 class="text-lg font-bold text-white leading-snug">{r.title}</h3>
              <p class="text-sm text-fg leading-relaxed flex-1"><Rich text={r.desc} /></p>
              <code class="self-start text-xs font-mono text-primary bg-primary/10 rounded px-2 py-1">{r.proof}</code>
            </Card>
          );
        }}
      </For>
    </div>
  </div>
);
