import { For, Suspense } from "solid-js";
import MainLayout from "@/layouts/MainLayout";
import { ChipVersion } from "@/components/chipversion";
import { HeroDemo } from "@/components/HeroDemo";
import { Button } from "@/components/button";
import { Download } from "@/components/svgs/Download";
import { Code } from "@/components/svgs/Code";
import { FeaturesSection } from "@/components/FeaturesSection";
import { StatsSection } from "@/components/StatsSection";
import { WindowSwitcherSection } from "@/components/WindowSwitcherSection";
import { BrowserSection } from "@/components/BrowserSection";
import { CopyBlock } from "~/components/CopyBlock";
import CliFlags from "~/components/cliflags";
import { ComingFrom } from "~/components/ComingFrom";
import { Readybar } from "~/components/readybar";
import { DownloadSection } from "~/components/DownloadSection";
import { ScreenshotTabs } from "~/components/ScreenshotTabs";
import Seo, { SITE_URL } from "~/components/Seo";
import { FaqSection, faqJsonLd } from "~/components/FaqSection";
import { WhyZenkai } from "~/components/WhyZenkai";

const buildCmd = `git clone https://github.com/dayvster/zenkai
cd zenkai
zig build`;

const proofPoints = [
  { strong: "Switch and snap windows, even on Wayland:", rest: "KDE Plasma, Hyprland, Sway, X11, Windows and macOS." },
  { strong: "Ctrl+K on any result", rest: "to snap a window, rename a file, copy a path or open a private window." },
  { strong: "Your apps, windows, files, browser tabs and math", rest: "in one search bar, on every OS you use." },
  { strong: "Free, open source, no account:", rest: "every feature included, nothing to sign up for." },
];

const dependencies = [
  { name: "Zig 0.17.0", desc: "The compiler and build system. Get it from ziglang.org; most distro packages are too old." },
  { name: "Qt 6.8.2", desc: "Development libraries for Core, Gui, Widgets and Svg (qt6-base and qt6-svg)." },
  { name: "GCC or Clang", desc: "Zig uses it to link the C++ parts, since Qt is written in C++." },
  { name: "pkg-config", desc: "Helps the build find the Qt headers and libraries on Linux." },
];

// Lets search engines show Zenkai as an app: free, open source, with its platforms.
const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Zenkai",
  alternateName: "Zenkai Launcher",
  description: "A free, keyboard-driven app launcher and window switcher for Linux, Windows and macOS. Apps, windows (even on Wayland), files and browser tabs in one search bar, with actions on every result.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  screenshot: [
    `${SITE_URL}/imgs/screens/launcher.webp`,
    `${SITE_URL}/imgs/screens/switcher.webp`,
    `${SITE_URL}/imgs/screens/file-actions.webp`,
    `${SITE_URL}/imgs/screens/calculator.webp`,
  ],
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Application launcher",
  operatingSystem: "Linux, Windows, macOS",
  isAccessibleForFree: true,
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  downloadUrl: "https://github.com/dayvster/zenkai/releases/latest",
  installUrl: `${SITE_URL}/docs/installation/`,
  softwareHelp: `${SITE_URL}/docs/`,
  codeRepository: "https://github.com/dayvster/zenkai",
  programmingLanguage: "Zig",
  featureList: [
    "Fuzzy search for apps, files and folders",
    "Window switching on KDE Plasma, Hyprland, Sway, X11, Windows and macOS",
    "Snap, maximize and move windows from the keyboard",
    "File previews and file actions",
    "Calculator, unit and currency conversion",
    "Clipboard history",
    "Browser tabs, history and bookmarks search",
    "Emoji picker",
    "dmenu mode for scripts",
    "65+ themes",
    "Lua plugins",
  ],
  keywords: "app launcher, application launcher, window switcher, Wayland launcher, Linux launcher, Raycast alternative, Alfred alternative, rofi alternative, PowerToys Run alternative, KRunner alternative",
  author: { "@type": "Person", name: "dayvster", url: "https://dayvster.com" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

// The site itself, so search engines show "Zenkai" as its name.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Zenkai",
  alternateName: "Zenkai Launcher",
  url: `${SITE_URL}/`,
  inLanguage: "en",
};

export default function Home() {
  return (
    <MainLayout>
      <Seo
        description="Free, open source app launcher and window switcher for Linux, Windows and macOS. Launch apps, switch windows on Wayland and find files from one search bar."
        jsonLd={[websiteJsonLd, softwareJsonLd, faqJsonLd]}
      />
      <section class="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center mt-6 sm:mt-16 px-4 sm:px-6">
        <div class="flex flex-col gap-5 w-full items-center lg:items-start text-center lg:text-left">
          {/* Both release lookups wait in their own boundary, so the rest of the page renders
              once. Re-rendering it would add the canonical link to the head a second time. */}
          <Suspense>
            <ChipVersion />
          </Suspense>
          <h1 class="main-heading text-[2.5rem] sm:text-6xl lg:text-[4.25rem] font-black text-white leading-[1.05]">
            Your whole desktop, <br class="hidden sm:block" />
            <span class="text-primary">one keystroke away.</span>
          </h1>
          <p class="max-w-[560px] text-base sm:text-lg text-fg leading-relaxed">
            Zenkai is the launcher that runs your whole desktop from the keyboard. Open apps, jump to any window and snap
            it into place, find and preview files, pull up a browser tab, do the math. It's on screen in about 30 ms, on
            Linux, Windows and macOS.
          </p>

          <ul class="flex flex-col gap-2 text-sm text-left">
            <For each={proofPoints}>
              {(p) => (
                <li class="flex items-start gap-2.5">
                  <span class="mt-0.5 text-primary font-bold">✓</span>
                  <span class="text-fg">
                    <span class="text-white font-semibold">{p.strong}</span> {p.rest}
                  </span>
                </li>
              )}
            </For>
          </ul>

          <div class="mt-1 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start w-full sm:w-auto">
            <a href="#download">
              <Button variant="solid" class="w-full sm:w-auto cursor-pointer gap-2 text-black fill-black">
                <Download />
                Download Zenkai
              </Button>
            </a>
            <a href="https://github.com/dayvster/zenkai" target="_blank">
              <Button variant="outlined-white" class="w-full sm:w-auto cursor-pointer gap-2 text-white hover:text-black fill-white hover:fill-black transition-all">
                <Code size={18} />
                View on GitHub
              </Button>
            </a>
          </div>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-2 justify-center lg:justify-start text-xs text-muted">
            <img
              src="https://img.shields.io/github/stars/dayvster/zenkai?style=flat&label=stars&color=fe9132&labelColor=1F2430"
              alt="GitHub stars"
              height="20"
              class="h-5"
            />
            <span>Open source · GPL-3.0</span>
            <span>No account, no telemetry</span>
            <span>Linux, Windows & macOS</span>
          </div>
        </div>

        <div class="w-full sm:w-[560px] lg:w-[600px] xl:w-[640px] shrink-0">
          <HeroDemo />
        </div>
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <WhyZenkai />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6 flex flex-col gap-3 sm:gap-8">
        <FeaturesSection />
        <StatsSection />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <ScreenshotTabs />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <WindowSwitcherSection />
      </section>

      <section id="browser" class="mt-16 sm:mt-32 px-4 sm:px-6 scroll-mt-20">
        <BrowserSection />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <ComingFrom />
      </section>

      <section class="px-4 sm:px-6 mt-16 sm:mt-32">
        <Suspense>
          <DownloadSection />
        </Suspense>
      </section>

      <section class="px-4 sm:px-6 mt-16 sm:mt-32">
        <h2 class="text-2xl sm:text-4xl font-black text-white mb-2">Build it from source</h2>
        <p class="text-fg mb-10">
          Zig fetches libqt6zig, ziglua and kwinctl by itself, so you only need the toolchain and Qt.{" "}
          <a href="/docs/installation" class="text-primary hover:underline">Full install guide →</a>
        </p>

        <div class="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <ul class="lg:w-1/2 space-y-4">
            <For each={dependencies}>
              {(d) => (
                <li class="flex items-start gap-3">
                  <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <div>
                    <p class="text-sm text-white font-semibold">{d.name}</p>
                    <p class="text-xs text-muted">{d.desc}</p>
                  </div>
                </li>
              )}
            </For>
          </ul>

          <div class="lg:w-1/2">
            <div class="bg-primary rounded-2xl p-5 sm:p-8">
              <p class="text-black font-bold text-lg mb-1">Build from source</p>
              <p class="text-black/70 text-sm mb-5">The binary ends up in zig-out/bin/zenkai.</p>
              <CopyBlock
                code={buildCmd}
                class="bg-black rounded-xl p-4 font-mono text-xs sm:text-sm text-white/90 whitespace-pre-wrap break-all leading-relaxed"
              />
            </div>
          </div>
        </div>
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <CliFlags />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <FaqSection />
      </section>

      <section class="mt-16 sm:mt-32 px-4 sm:px-6">
        <Readybar />
      </section>
    </MainLayout>
  );
}
