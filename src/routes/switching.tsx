import { For } from "solid-js";
import MainLayout from "@/layouts/MainLayout";
import Seo, { pageUrl, SITE_URL } from "~/components/Seo";
import { Card } from "~/components/Card";
import { LauncherDetail } from "~/components/ComingFrom";
import { launchers } from "~/lib/switching";

export default function Switching() {
  return (
    <MainLayout>
      <Seo
        title="Switch from Raycast, Alfred, PowerToys or rofi"
        description="What you'll love about Zenkai coming from Raycast, Alfred, Spotlight, PowerToys, Flow Launcher, KRunner, rofi or Ulauncher, and what's worth knowing."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Zenkai", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Switching", item: pageUrl("/switching") },
          ],
        }}
      />
      <div class="px-4 sm:px-6 py-12 sm:py-20 max-w-5xl mx-auto w-full">
        <div class="text-center mb-10">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            Switching to <span class="text-primary">Zenkai</span>
          </h1>
          <p class="text-fg text-lg max-w-2xl mx-auto">
            Every launcher here is good at something, and Zenkai learned from all of them. Find the one you use today to
            see what carries over, what you'll gain, and what's worth knowing before you switch.
          </p>
        </div>

        <nav class="flex flex-wrap justify-center gap-2 mb-16">
          <For each={launchers}>
            {(l) => (
              <a
                href={`#${l.id}`}
                class="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-border-100 text-fg hover:border-primary hover:text-primary transition-colors"
              >
                {l.name}
              </a>
            )}
          </For>
        </nav>

        <For each={launchers}>
          {(l) => (
            <section id={l.id} class="mb-14 scroll-mt-24">
              <span class="text-[10px] font-semibold uppercase tracking-widest text-muted">{l.platform}</span>
              <h2 class="text-2xl sm:text-3xl font-black text-white mt-1 mb-2 flex items-center gap-3">
                <span class="w-1.5 h-8 bg-primary rounded-full" />
                Coming from {l.name}
              </h2>
              <p class="text-fg mb-6">{l.pitch}</p>
              <Card class="p-5 sm:p-8">
                <LauncherDetail launcher={l} />
              </Card>
            </section>
          )}
        </For>

        <Card class="flex flex-col gap-4 py-10 px-6 text-center">
          <h2 class="text-2xl text-white font-bold">Try it next to what you have</h2>
          <p class="max-w-lg mx-auto text-muted">
            Zenkai doesn't take over anything until you bind it to a key, so you can run it alongside your current
            launcher for a week and keep whichever one your fingers reach for.
          </p>
          <div class="flex flex-wrap justify-center gap-4 text-sm">
            <a href="/#download" class="text-primary hover:underline font-semibold">
              Download Zenkai
            </a>
            <a href="/docs/hotkeys" class="text-primary hover:underline">
              Set up a hotkey
            </a>
            <a href="/roadmap" class="text-primary hover:underline">
              See what's coming
            </a>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
