import MainLayout from "@/layouts/MainLayout";
import Seo, { pageUrl, SITE_URL } from "~/components/Seo";
import { Card } from "~/components/Card";
import { FaqSection, faqJsonLd } from "~/components/FaqSection";

export default function Faq() {
  return (
    <MainLayout>
      <Seo
        title="FAQ"
        description="Answers about Zenkai: is it free, which platforms it runs on, Wayland window switching, accounts, speed, hotkeys, dmenu scripts, clipboard privacy and plugins."
        jsonLd={[
          faqJsonLd,
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Zenkai", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "FAQ", item: pageUrl("/faq") },
            ],
          },
        ]}
      />
      <div class="px-4 sm:px-6 py-12 sm:py-20 max-w-5xl mx-auto w-full">
        <div class="text-center mb-12">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            Questions <span class="text-primary">people ask</span>
          </h1>
          <p class="text-fg text-lg max-w-2xl mx-auto">
            The short answers. For the long ones, see the{" "}
            <a href="/docs" class="text-primary hover:underline">
              docs
            </a>
            .
          </p>
        </div>

        <FaqSection />

        <Card class="mt-16 lg:ml-[248px] flex flex-col gap-4 py-10 px-6 text-center">
          <h2 class="text-2xl text-white font-bold">Still wondering?</h2>
          <p class="max-w-lg mx-auto text-muted">
            Ask on GitHub, see how Zenkai compares to the launcher you use now, or check what's coming next.
          </p>
          <div class="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://github.com/dayvster/zenkai/issues" target="_blank" class="text-primary hover:underline">
              Ask a question
            </a>
            <a href="/switching" class="text-primary hover:underline">
              Switching guide
            </a>
            <a href="/roadmap" class="text-primary hover:underline">
              Roadmap
            </a>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
