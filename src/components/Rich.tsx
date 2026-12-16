import { For } from "solid-js";

// Renders text where **phrases** are bold, for copy that should be skimmable.
export const Rich = (props: { text: string }) => (
  <For each={props.text.split("**")}>
    {(part, i) => (i() % 2 === 1 ? <strong class="font-semibold text-white">{part}</strong> : part)}
  </For>
);
