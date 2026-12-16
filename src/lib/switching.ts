// One entry per launcher people switch from. Shared by the home page's "Coming from
// another launcher?" section and the full /switching guide.
//
// **text** is shown in bold: one crucial phrase per line, so the page can be skimmed.
//
// Keep it honest: `love` is what Zenkai adds for someone used to that launcher, `miss` is
// what they'd give up today. Every claim about another launcher should be one its own
// users would agree with.

export type Launcher = {
  id: string;
  name: string;
  platform: string;
  // One line for the home page card.
  pitch: string;
  love: string[];
  miss: string[];
  // How to carry the old habit over.
  tip: string;
};

export const launchers: Launcher[] = [
  {
    id: "raycast",
    name: "Raycast",
    platform: "macOS, Windows",
    pitch: "The same actions-on-everything idea, free in full, open source and on Linux too.",
    love: [
      "**No account, no sign-in, ever.** Everything is free too: **no Pro plan**, nothing locked away.",
      "**The same shortcut you already know:** ⌘K on macOS and Ctrl+K on Windows and Linux open the actions for any result, just like in Raycast.",
      "**Raycast has no Linux version; Zenkai does.** If you use Linux alongside Windows or macOS, you get **the same launcher on all three**, with the same shortcuts, themes and plugins.",
      "**Open source under GPL-3.0.** A plugin is a folder with a Lua file: **no Node.js, no build step**.",
      "**Window switching and snapping** live in the same search bar.",
    ],
    miss: [
      "Raycast's store has **thousands of extensions**. Zenkai's plugin library is just getting started.",
      "There's **no AI chat, notes or cloud sync**, and no plans to bolt them on.",
      "Snippets **copy their text** rather than typing it into other apps, and **clipboard history is Linux-only** for now.",
      "On macOS Zenkai is **a Qt app rather than a native one**, built for Apple Silicon and **not notarized yet**.",
    ],
    tip: "**Your muscle memory carries over:** ⌘K on a Mac (Ctrl+K on Windows and Linux) opens the actions, and quicklinks work the same way: type link: and your keyword.",
  },
  {
    id: "alfred",
    name: "Alfred",
    platform: "macOS",
    pitch: "Workflows-level power without a Powerpack, and it comes with you to Linux and Windows.",
    love: [
      "**No Powerpack to buy and no account to make:** actions, snippets, themes and plugins are all included.",
      "**A window switcher with snapping is built in**, not a workflow you have to find.",
      "**Files preview** right next to the result list as you move through them.",
      "Your setup works **the same on Linux and Windows**.",
    ],
    miss: [
      "Alfred's **workflow gallery is huge** and battle-tested; Zenkai's plugins are young.",
      "Alfred is **a native Mac app with over a decade of polish**, and its file search rides on **the Spotlight index**.",
      "**Text expansion** that types into other apps is on the roadmap, **not in yet**.",
    ],
    tip: "**Alfred's file navigation is Zenkai's folder browsing:** type ~/ and keep going, with a preview of whatever is selected.",
  },
  {
    id: "spotlight",
    name: "Spotlight",
    platform: "macOS",
    pitch: "Keep the ⌘Space habit and add window snapping, file previews, themes and plugins.",
    love: [
      "**Jump to any open window** and snap it to a half, maximize it or send it to the next display.",
      "**⌘K on any result** for its actions: rename, copy a path, reveal in Finder, snap a window.",
      "**Files preview** next to the results as you move through them.",
      "**65+ themes, Lua plugins**, and **the same launcher on Linux and Windows**.",
    ],
    miss: [
      "Spotlight is **built in** and **indexes everything on your Mac, file contents included**. Zenkai matches file names and walks folders as you type.",
      "In macOS Tahoe, Spotlight gained **actions, Quick Keys and clipboard history**, all deeply tied into macOS apps.",
      "Zenkai's macOS build is **newer than its Linux one**, and it **isn't notarized yet**.",
    ],
    tip: "**Give ⌘Space to Zenkai:** turn off Spotlight's shortcut under System Settings → Keyboard → Keyboard Shortcuts → Spotlight.",
  },
  {
    id: "powertoys",
    name: "PowerToys Run & Command Palette",
    platform: "Windows",
    pitch: "Apps, files, math and windows, plus snapping from the keyboard and a look you can theme.",
    love: [
      "**Snap a window** to a half, maximize, center it or move it to the next display, **all from the keyboard**.",
      "**File previews and file actions** right in the launcher.",
      "**65+ themes** with a **live preview** in the settings window.",
      "**Plugins in a few lines of Lua**, no compiling. And **the same launcher on Linux and macOS**.",
    ],
    miss: [
      "Command Palette is **Microsoft's own, actively developed** launcher, with C# extensions and **Windows Search** behind it.",
      "The latest release, v1.7, **has no Windows build**. v1.4 has one, and **the next release brings it back**.",
      "**Clipboard history and the background service are Linux-only** for now, so on Windows Zenkai starts fresh on each hotkey (in about 30 ms).",
    ],
    tip: "**Zenkai finds your apps through Start Menu shortcuts** like Run does, and **zenkai.exe --run** gives you its version of the Run box.",
  },
  {
    id: "flow",
    name: "Flow Launcher",
    platform: "Windows",
    pitch: "The same prefix-driven speed, with window management and the same launcher on every OS.",
    love: [
      "**Window switching and snapping** are built in.",
      "**Prefixes you'll recognise:** win:, file:, emoji:, link:, snip:.",
      "**65+ themes**, **file previews**, and a settings window with a live preview.",
      "Moves with you to **Linux and macOS**.",
    ],
    miss: [
      "Flow's **plugin store is big and active**, and its **Everything integration** searches your whole disk instantly.",
      "Zenkai walks folders as you type; **indexed file search is on the roadmap**.",
      "**Windows builds come back with the next release** (v1.4 has one today).",
    ],
    tip: "**Flow's action keywords are Zenkai's prefixes:** win: for windows, file: for files, and your own in any Lua plugin's manifest.",
  },
  {
    id: "krunner",
    name: "KRunner",
    platform: "KDE Plasma",
    pitch: "An actions pane on every result, window layouts from the keyboard, and 65+ themes.",
    love: [
      "**Ctrl+K on any result** for its actions: snap, maximize, move to the next display, rename, copy a path.",
      "**File previews** while you browse folders.",
      "**65+ themes**, from Breeze to Catppuccin.",
      "**Window switching built in on Plasma 6**, with nothing extra to install, and **the same launcher on Hyprland, Sway, Windows and macOS**.",
    ],
    miss: [
      "KRunner is **part of Plasma** and **plugs into all of KDE**: Baloo's file index, runners for almost every KDE app, and system settings.",
      "On Plasma Wayland, KWin can place Zenkai **in the top-left corner** until **layer-shell support** lands.",
    ],
    tip: "**Plasma uses Alt+Space for KRunner.** Clear it under System Settings → Shortcuts → KRunner, then give it to Zenkai.",
  },
  {
    id: "rofi",
    name: "rofi, wofi & fuzzel",
    platform: "Linux",
    pitch: "No scripts to glue together, and --dmenu keeps the ones you already have working.",
    love: [
      "Windows, files, previews, a calculator, emoji and browser tabs **work out of the box**.",
      "**zenkai --dmenu** reads stdin and prints the choice, so **your scripts keep working**, with icons if you want them.",
      "**A settings window** instead of a config file to tweak (though zenkai.conf is there if you prefer).",
      "**Window switching** on Plasma, Hyprland, Sway and X11 **from the same binary**.",
    ],
    miss: [
      "rofi and friends are **tiny, start in a blink** and can be **styled down to every pixel**. Zenkai is **a Qt app using around 34 MB**, and you theme it rather than rebuild its layout.",
      "**Their minimalism is the point.** Zenkai does more, so there's more of it.",
    ],
    tip: "**Swap rofi -dmenu for zenkai --dmenu** --prompt=\"Pick:\" in your scripts.",
  },
  {
    id: "linux-launchers",
    name: "Ulauncher, Albert & Vicinae",
    platform: "Linux",
    pitch: "Window switching that works on Wayland, and a launcher that also runs on Windows and macOS.",
    love: [
      "**Switch, snap and move windows on Wayland**: KDE Plasma, Hyprland and Sway, as well as X11.",
      "**Tabs, history and bookmarks from every running browser** in one list, Firefox and Chromium alike.",
      "**Clipboard history** you can search and pin, with the optional background service.",
      "**One launcher on Linux, Windows and macOS.**",
    ],
    miss: [
      "They have **bigger extension catalogs**, and Vicinae can even **run many Raycast extensions**.",
      "Zenkai's **public plugin index is still to come**, so for now you install plugins by folder or from an index URL.",
    ],
    tip: "**A Zenkai plugin is a folder with a manifest.json and a main.lua.** The Your First Plugin guide builds one in ten minutes.",
  },
];
