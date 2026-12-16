import cli from "~/data/cli.json";
import config from "~/data/config.json";

// The CLI flags and settings come from src/data/*.json, which scripts/gen-reference.mjs
// writes from zenkai's own source, so every flag and setting the code accepts is listed.
// This file only adds grouping and friendlier wording. A flag or setting missing here
// still shows up, under "Other", with the description from the code.

export type Flag = { flag: string; value: string | null; short: string | null; description: string };
export type Setting = { key: string; type: string; default: string | null; comments: string[] };

export const referenceVersion = cli.generated_from;
export const flags = cli.flags as Flag[];
export const settings = config.settings as Setting[];

export const flagGroups: { id: string; title: string; intro?: string; flags: string[] }[] = [
  {
    id: "modes",
    title: "Modes",
    flags: ["--window-switcher", "--no-window-switcher", "--run", "--dmenu", "--prompt", "--settings", "--no-dapps", "--menu"],
  },
  {
    id: "background-service",
    title: "Background service",
    intro: "Linux only. See [Background Service](/docs/background-service).",
    flags: ["--service", "--toggle", "--clipboard-history", "--quit-service"],
  },
  {
    id: "plugin-index",
    title: "Installing plugins",
    intro: "See [Installing Plugins](/docs/installing-plugins).",
    flags: ["--search", "--install", "--uninstall", "--update", "--installed", "--index"],
  },
  {
    id: "window",
    title: "Window and display",
    flags: ["--size", "--width", "--height", "--fullscreen", "--monitor", "--list-monitors", "--no-icons", "--icons", "--no-bottom-bar", "--file-previews", "--no-file-previews"],
  },
  {
    id: "theme",
    title: "Theme and animation",
    flags: ["--theme", "--list-themes", "--theme-reloader", "--no-animations", "--animation-interval", "--animation-easing"],
  },
  { id: "actions", title: "Desktop actions", flags: ["--show-actions", "--actions-bottombar"] },
  { id: "plugins", title: "Plugins", flags: ["--no-plugins", "--plugin", "--clipboard", "--url-handler"] },
  {
    id: "behavior",
    title: "Behavior",
    flags: ["--close-on-focus-out", "--no-close-on-focus-out", "--show-backdrop", "--language"],
  },
  { id: "debugging", title: "Debugging", flags: ["--verbose", "--debug", "--benchmark-startup", "--benchmark-all", "--help"] },
];

export const flagText: Record<string, string> = {
  "--window-switcher": "Start as a window switcher with open windows already listed",
  "--no-window-switcher": "Turn off the built-in `win:` window search",
  "--run": "Windows only: open Run mode and run the typed command or URL",
  "--dmenu": "Pick from the lines on stdin and print the choice, or the typed text when nothing matches. Escape exits with status 1",
  "--prompt": "Placeholder text for the search field, e.g. `--dmenu --prompt=\"Branch\"`",
  "--settings": "Open the settings window instead of the launcher",
  "--no-dapps": "Skip app scanning (for plugin-only or `--menu` setups)",
  "--menu": "Add a custom entry. Repeatable. Skips app scanning",
  "--service": "Run in the background with the window hidden until `--toggle` shows it",
  "--toggle": "Show or hide the service's launcher; starts Zenkai normally when no service is running",
  "--clipboard-history": "With `--toggle`: open the clipboard history",
  "--quit-service": "Stop the background service",
  "--search": "List the plugins in the plugin index, or those matching TERM",
  "--install": "Install plugins from the plugin index. Takes several names",
  "--uninstall": "Remove plugins installed with `--install`",
  "--update": "Reinstall plugins whose version in the index changed",
  "--installed": "List the plugins installed with `--install`",
  "--index": "Use another plugin index: an HTTPS URL or a local file",
  "--size": "Icon size in pixels (default: 32)",
  "--width": "Window width in pixels (default: 600)",
  "--height": "Window height in pixels (default: 500)",
  "--fullscreen": "Start fullscreen on the selected monitor",
  "--monitor": "Open on a specific monitor (0-based, default: the one under the cursor)",
  "--list-monitors": "List monitors with their index and geometry, then exit",
  "--no-icons": "Hide icons",
  "--icons": "Show icons (minimal builds hide them by default)",
  "--no-bottom-bar": "Hide the bottom bar (the actions shortcut still works)",
  "--file-previews": "Show the file preview pane",
  "--no-file-previews": "Hide previews, overriding the config (the last flag wins)",
  "--theme": "Built-in theme name, `native`, or a path to a .qss file",
  "--list-themes": "List all themes with descriptions, then exit",
  "--theme-reloader": "Reload .qss files live as you edit them (needs `--debug`)",
  "--no-animations": "Turn off window animations",
  "--animation-interval": "Animation length in milliseconds (default: 200)",
  "--animation-easing": "Easing curve: linear, out-cubic, out-back, …",
  "--show-actions": "Show [Desktop Action] entries such as New Window",
  "--actions-bottombar": "Show desktop actions in the bottom bar instead of the list",
  "--no-plugins": "Don't load any plugins",
  "--plugin": "Load only this plugin. Repeatable",
  "--clipboard": "Pipe links from plugins into this command (e.g. `wl-copy`) instead of opening them",
  "--url-handler": "Program plugins use to open URLs (default: `xdg-open`)",
  "--close-on-focus-out": "Close when Zenkai loses focus",
  "--no-close-on-focus-out": "Stay open when Zenkai loses focus",
  "--show-backdrop": "Transparent fullscreen layer behind Zenkai; clicking it closes Zenkai",
  "--language": "Interface language (e.g. fr, de)",
  "--verbose": "More logging",
  "--debug": "More logging plus startup timings",
  "--benchmark-startup": "Print startup timings as JSON after the list is painted, then exit",
  "--benchmark-all": "Time every startup stage (Debug builds)",
  "--help": "Show all flags and exit",
};

export const settingGroups: { id: string; title: string; keys: string[] }[] = [
  {
    id: "window",
    title: "Window",
    keys: ["window_width", "window_height", "fullscreen", "monitor", "window_opacity", "corner_radius", "layout_margin", "layout_spacing", "icon_size"],
  },
  { id: "look", title: "Theme and text", keys: ["theme", "font_size", "search_font_size", "file_previews"] },
  {
    id: "search",
    title: "Search",
    keys: ["fallback_search", "search_engine", "system_commands", "disabled_plugins"],
  },
  {
    id: "behavior",
    title: "Behavior",
    keys: ["close_on_focus_out", "show_backdrop", "background_service", "clipboard", "url_handler"],
  },
  { id: "animation", title: "Animation", keys: ["no_animations", "animation_interval", "animation_easing"] },
  {
    id: "bottom-bar",
    title: "Bottom bar",
    keys: ["bottom_bar_margin_top", "bottom_bar_margin_bottom", "bottom_bar_margin_left", "bottom_bar_margin_right", "bottom_bar_spacing"],
  },
];

export const settingText: Record<string, string> = {
  window_width: "Window width in pixels",
  window_height: "Window height in pixels",
  fullscreen: "Start fullscreen",
  monitor: "Monitor to open on, from 0. Unset opens on the one under the cursor",
  window_opacity: "Background opacity in percent; text stays opaque",
  corner_radius: "Window corner radius in pixels",
  layout_margin: "Space between the window border and its contents",
  layout_spacing: "Space between the search bar and the list",
  icon_size: "Icon size in the list, in pixels",
  theme: "Theme name, `native`, or a path to a .qss file. Unset uses the default theme",
  font_size: "Result text size in pixels. Unset keeps the theme's",
  search_font_size: "Search bar text size in pixels. Unset keeps the theme's",
  file_previews: "Show the file preview pane",
  fallback_search: "When nothing matches, offer to search the web for what you typed",
  search_engine: "`duckduckgo`, `google`, `bing`, `brave`, `startpage`, `kagi`, `ecosia`, or a URL with `%s` where the query goes. Unset means DuckDuckGo",
  system_commands: "Lock, sleep, log out, restart, shut down and empty trash in the main search",
  disabled_plugins: "Comma-separated plugin names that aren't loaded unless picked with `--plugin`, e.g. `\"emoji, quicklinks\"`",
  close_on_focus_out: "Close when Zenkai loses focus",
  show_backdrop: "Transparent fullscreen layer behind Zenkai that closes it when clicked",
  background_service: "Linux: keep Zenkai loaded after closing it, so it opens instantly and keeps a clipboard history",
  clipboard: "When set, links from plugins are piped to this command (e.g. `wl-copy`) instead of opened",
  url_handler: "Program that opens links from plugins; empty means `xdg-open`",
  no_animations: "Turn off window animations",
  animation_interval: "Animation length in milliseconds",
  animation_easing: "linear, in-quad, out-quad, in-out-quad, in-cubic, out-cubic, in-out-cubic, out-back or in-out-back",
  bottom_bar_margin_top: "Space above the bottom bar",
  bottom_bar_margin_bottom: "Space below the bottom bar",
  bottom_bar_margin_left: "Space left of the bottom bar",
  bottom_bar_margin_right: "Space right of the bottom bar",
  bottom_bar_spacing: "Space between the bottom bar's items",
};
