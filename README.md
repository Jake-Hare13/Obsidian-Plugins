# Obsidian Plugins

Plugins for [Obsidian](https://obsidian.md). Each plugin lives in its own folder, with its own README covering setup and usage.

| Plugin | What it does |
| --- | --- |
| [**Notepad Sidebar**](notepad-sidebar/) | A Notepad++-style tabbed scratchpad in the sidebar. Tabs persist across restarts, with syntax highlighting for 35 languages, split view, compare, five-colour word highlighting, bookmarks, and saving to a notes folder. |

[![Notepad Sidebar](notepad-sidebar/docs/images/hero.png)](notepad-sidebar/)

## Installing a plugin

1. Open the [Releases](https://github.com/Jake-Hare13/Obsidian-Plugins/releases) page and download the zip for the plugin you want, e.g. `notepad-sidebar-1.2.1.zip`.
2. Unzip it into your vault's `.obsidian/plugins/` folder. In Obsidian, *Settings → Community plugins → folder icon* opens that folder.
3. In *Settings → Community plugins*, refresh the list and enable the plugin.

Each plugin's README has the full details.

## Repository layout

```text
.
├── notepad-sidebar/          Notepad Sidebar plugin (source, README, screenshots)
└── .github/workflows/
    ├── build.yml             Builds every plugin on pull requests and pushes to main
    └── release-*.yml         Publishes a plugin's release when its version is bumped on main
```

Releases are tagged per plugin, as `<plugin-folder>-<version>` (for example `notepad-sidebar-1.2.1`), so plugins can be released independently. A release is published automatically when a plugin's version is bumped on `main`.
