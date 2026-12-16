import { For, JSX, Show } from "solid-js";
import { Table, Th, Td, TdDesc } from "./Table";
import { flagGroups, flags, flagText, settingGroups, settings, settingText, type Flag, type Setting } from "~/lib/reference";

// Inline Markdown for reference descriptions: `code` and [links](/path).
export const InlineMd = (props: { text: string }): JSX.Element => (
  <For each={props.text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/)}>
    {(part) => {
      if (part.startsWith("`")) return <code>{part.slice(1, -1)}</code>;
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) return <a href={link[2]}>{link[1]}</a>;
      return part;
    }}
  </For>
);

const flagName = (f: Flag) => (f.short ? `${f.flag}, ${f.short}` : f.flag);

const FlagRows = (props: { list: Flag[] }) => (
  <Table>
    <tr>
      <Th>Flag</Th>
      <Th>Value</Th>
      <Th>Description</Th>
    </tr>
    <For each={props.list}>
      {(f) => (
        <tr id={`flag${f.flag.slice(1)}`}>
          <Td>{flagName(f)}</Td>
          <Td>{f.value?.trim() ?? "-"}</Td>
          <TdDesc>
            <InlineMd text={flagText[f.flag] ?? f.description} />
          </TdDesc>
        </tr>
      )}
    </For>
  </Table>
);

// Every flag, in the groups from ~/lib/reference, then any the groups don't name.
export const FlagReference = () => {
  const grouped = new Set(flagGroups.flatMap((g) => g.flags));
  const other = flags.filter((f) => !grouped.has(f.flag));
  const byName = (names: string[]) => names.map((n) => flags.find((f) => f.flag === n)).filter((f): f is Flag => !!f);
  return (
    <>
      <For each={flagGroups}>
        {(g) => (
          <Show when={byName(g.flags).length > 0}>
            <h2 id={g.id}>{g.title}</h2>
            {g.intro && (
              <p>
                <InlineMd text={g.intro} />
              </p>
            )}
            <FlagRows list={byName(g.flags)} />
          </Show>
        )}
      </For>
      <Show when={other.length > 0}>
        <h2 id="other">Other</h2>
        <FlagRows list={other} />
      </Show>
    </>
  );
};

const shownDefault = (s: Setting) => {
  if (s.default === null) return "unset";
  if (s.default === "") return s.type === "list" ? "empty" : '""';
  return s.type === "text" ? `"${s.default}"` : s.default;
};

const SettingRows = (props: { list: Setting[] }) => (
  <Table>
    <tr>
      <Th>Setting</Th>
      <Th>Default</Th>
      <Th>Description</Th>
    </tr>
    <For each={props.list}>
      {(s) => (
        <tr id={`setting-${s.key}`}>
          <Td>{s.key}</Td>
          <Td>{shownDefault(s)}</Td>
          <TdDesc>
            <InlineMd text={settingText[s.key] ?? s.comments.join(" ")} />
          </TdDesc>
        </tr>
      )}
    </For>
  </Table>
);

// Every setting zenkai.conf accepts, grouped, then any the groups don't name.
export const SettingReference = () => {
  const grouped = new Set(settingGroups.flatMap((g) => g.keys));
  const other = settings.filter((s) => !grouped.has(s.key));
  const byKey = (keys: string[]) => keys.map((k) => settings.find((s) => s.key === k)).filter((s): s is Setting => !!s);
  return (
    <>
      <For each={settingGroups}>
        {(g) => (
          <Show when={byKey(g.keys).length > 0}>
            <h3 id={`settings-${g.id}`}>{g.title}</h3>
            <SettingRows list={byKey(g.keys)} />
          </Show>
        )}
      </For>
      <Show when={other.length > 0}>
        <h3 id="settings-other">Other</h3>
        <SettingRows list={other} />
      </Show>
    </>
  );
};
