import { createSignal, For, Show } from "solid-js";
import { Card } from "./Card";
import { launchers, type Launcher } from "~/lib/switching";
import { Rich } from "./Rich";

// The "What you'll love / Worth knowing / Bring your habits" panel for one launcher. Used on
// the home page (one at a time, picked with tabs) and on /switching (all of them).
export const LauncherDetail = (props: { launcher: Launcher }) => (
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
    <div>
      <h4 class="text-sm font-semibold uppercase tracking-widest text-primary mb-3">What you'll love</h4>
      <ul class="flex flex-col gap-2.5">
        <For each={props.launcher.love}>
          {(item) => (
            <li class="flex items-start gap-2.5 text-sm text-fg leading-relaxed">
              <span class="mt-0.5 text-primary font-bold shrink-0">✓</span>
              <span><Rich text={item} /></span>
            </li>
          )}
        </For>
      </ul>
    </div>
    <div class="flex flex-col gap-6">
      <div>
        <h4 class="text-sm font-semibold uppercase tracking-widest text-muted mb-3">Worth knowing</h4>
        <ul class="flex flex-col gap-2.5">
          <For each={props.launcher.miss}>
            {(item) => (
              <li class="flex items-start gap-2.5 text-sm text-fg leading-relaxed">
                <span class="mt-2 w-1.5 h-1.5 rounded-full bg-base-50 shrink-0" />
                <span><Rich text={item} /></span>
              </li>
            )}
          </For>
        </ul>
      </div>
      <div class="rounded-xl border border-primary/30 bg-primary/5 p-4">
        <p class="text-xs font-semibold uppercase tracking-widest text-primary-100 mb-1.5">Bring your habits</p>
        <p class="text-sm text-fg leading-relaxed"><Rich text={props.launcher.tip} /></p>
      </div>
    </div>
  </div>
);

export const ComingFrom = () => {
  const [selected, setSelected] = createSignal(launchers[0].id);
  const current = () => launchers.find((l) => l.id === selected()) ?? launchers[0];

  return (
    <div>
      <span class="text-xs font-semibold uppercase tracking-widest text-primary-100">Switching?</span>
      <h2 class="text-2xl sm:text-4xl font-black text-white mt-2 mb-3">Coming from another launcher?</h2>
      <p class="text-fg max-w-2xl mb-8">
        Zenkai borrows the best ideas from the launchers people already love, and brings them to every desktop. Pick
        yours to see what carries over, what's new, and what's worth knowing before you switch.
      </p>

      <div role="tablist" aria-label="Launcher you're coming from" class="flex flex-wrap gap-2 mb-6">
        <For each={launchers}>
          {(l) => (
            <button
              role="tab"
              id={`from-${l.id}`}
              aria-selected={selected() === l.id}
              aria-controls="from-panel"
              onClick={() => setSelected(l.id)}
              class={`cursor-pointer text-left rounded-xl border px-4 py-2.5 transition-colors ${
                selected() === l.id
                  ? "border-primary bg-primary/10 text-white"
                  : "border-border-100 text-fg hover:border-primary/60 hover:text-white"
              }`}
            >
              <span class="block text-sm font-bold">{l.name}</span>
              <span class="block text-[10px] font-semibold uppercase tracking-widest text-muted">{l.platform}</span>
            </button>
          )}
        </For>
      </div>

      <Card class="p-5 sm:p-8" id="from-panel" role="tabpanel" aria-labelledby={`from-${current().id}`}>
        <Show when={current()} keyed>
          {(l) => (
            <>
              <h3 class="text-xl sm:text-2xl font-black text-white mb-1">From {l.name}</h3>
              <p class="text-fg mb-6">{l.pitch}</p>
              <LauncherDetail launcher={l} />
            </>
          )}
        </Show>
      </Card>

      <p class="mt-5 text-sm text-muted">
        Every launcher side by side, in one page:{" "}
        <a href="/switching" class="text-primary hover:underline font-semibold">
          the full switching guide →
        </a>
      </p>
    </div>
  );
};
