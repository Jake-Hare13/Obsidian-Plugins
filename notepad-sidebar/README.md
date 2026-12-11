# Notepad Sidebar for Obsidian

A Notepad++-style tabbed scratchpad that lives in Obsidian's sidebar. Tabs survive restarts whether you saved them or not, and you can split the notepad to work on two tabs at once. You get proper syntax highlighting for 35 languages, and you can save to a notes folder in your vault whenever a scratch tab turns into something worth keeping.

![Notepad Sidebar: editor, reading view and notes directory](docs/images/hero.png)

## Contents

- [Features](#features)
- [Installation](#installation)
- [Updating](#updating)
- [Getting started](#getting-started)
- [Using the notepad](#using-the-notepad)
- [Split view](#split-view)
- [Opening files from Obsidian](#opening-files-from-obsidian)
- [Mobile, sync and non-Markdown files](#mobile-sync-and-non-markdown-files)
- [Settings](#settings)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Where your data lives](#where-your-data-lives)
- [Building from source](#building-from-source)
- [Publishing a release](#publishing-a-release)
- [Troubleshooting](#troubleshooting)

## Features

- **Split view**: two tabs at once, stacked or side by side, with a draggable divider.
- **Persistent tabs, like Notepad++.** Unsaved tabs come back after a restart, along with their cursor position, scroll position and language.
- **Syntax highlighting** for 35 languages: Bash, PowerShell, Python, JavaScript/TypeScript, JSON, YAML, TOML, INI, XML/HTML, CSS, SQL (standard, PL/SQL, PostgreSQL, MySQL), Go, Rust, C/C++, C#, Java, Kotlin, Groovy/Jenkinsfile, Dockerfile, Nginx, Diff, log files and more.
- **Six colour schemes**: Follow Obsidian, Notepad++ classic, Monokai, Solarized dark and light, and High contrast. Font, size and line height are adjustable too.
- **Save to a notes folder** as Obsidian notes (`.md`) or as plain files with the language's own extension (`.txt`, `.sh`, `.sql`…).
- **Notes directory panel** listing every saved note with its language, size, line count and when it was last changed.
- **Source / Reading toggle** that renders Markdown tabs with Obsidian's own renderer.
- **Copy reference**: copies a `[[link]]` to the tab's file, ready to paste into any note.
- **Append to today's daily note**: sends a tab, or just the selected text, to your daily note, under a heading you choose.
- **Open files from Obsidian in the notepad**, or in Notepad++, VS Code, Sublime Text or your system's default app.
- A full code editor: multi-cursor, rectangular selection, find and replace (with match case, whole word and regex), folding, bracket matching, and per-tab undo history.

## Installation

The plugin is three files: `main.js`, `manifest.json` and `styles.css`. Pick whichever install method suits you.

### Option 1: Manual install (any vault)

1. Download `notepad-sidebar-<version>.zip` from the [Releases](https://github.com/Jake-Hare13/Obsidian-Plugins/releases) page and unzip it. You should get a folder named `notepad-sidebar` containing the three files.
2. In Obsidian, open **Settings → Community plugins**. If **Restricted mode** is on, turn it off.
3. Click the **folder icon** next to *Installed plugins*. This opens `<your vault>/.obsidian/plugins/`, creating it if needed.
4. Copy the whole `notepad-sidebar` folder in, so you end up with:

   ```text
   <your vault>/
   └── .obsidian/
       └── plugins/
           └── notepad-sidebar/
               ├── main.js
               ├── manifest.json
               └── styles.css
   ```

5. Back in Obsidian, click the **refresh icon** next to *Installed plugins*, then switch on **Notepad Sidebar**.

> **Tip:** the `.obsidian` folder is hidden on macOS and Linux. The folder icon in step 3 opens it for you.

### Option 2: Build it yourself

See [Building from source](#building-from-source), then copy the three output files into `.obsidian/plugins/notepad-sidebar/` as in Option 1.

> **Why not BRAT?** BRAT installs one plugin per repository. This repository holds several plugins, so use the release zip instead.

### Mobile

The plugin works on Obsidian for iOS and Android. Put the same `notepad-sidebar` folder in the phone's copy of the vault at `.obsidian/plugins/`, using your sync tool or a file manager, then enable it in the app. Opening files in other apps and downloading a copy are desktop-only.

## Updating

Replace **only** `main.js`, `manifest.json` and `styles.css` in `.obsidian/plugins/notepad-sidebar/`. Then turn the plugin off and on again, or restart Obsidian.

> ⚠️ **Don't delete the whole `notepad-sidebar` folder when updating.** It also holds `data.json`, which stores your settings and every tab you haven't saved to a file. Notes you *have* saved live in your notes folder and are never affected. If you're unsure, copy `data.json` somewhere safe first.

## Getting started

1. Click the **notebook-with-pen icon** in the left ribbon, or run **Notepad Sidebar: Open notepad sidebar** from the command palette (`Ctrl/Cmd+P`). The notepad opens in the right sidebar.
2. Start typing in the `new 1` tab. There's nothing to save: it's kept automatically and will be there next time you open Obsidian.
3. Click the language name in the status bar to choose syntax highlighting.
4. When you want a real file, press `Ctrl/Cmd+S` to save it into your notes folder (`Notepad/` by default).

## Using the notepad

### Toolbar

![Toolbar](docs/images/toolbar.png)

From left to right:

| Button | What it does |
| --- | --- |
| Notes directory | Opens the panel listing your saved notes |
| New tab | `Ctrl/Cmd+N` |
| Open file | Pick any text file in the vault to open in a tab (`Ctrl/Cmd+O`) |
| Save | Save to the notes folder (`Ctrl/Cmd+S`) |
| Download | Save a copy to your computer, with the real extension (desktop only) |
| Copy all | Copy the whole tab to the clipboard |
| Copy reference | Copy a `[[link]]` to the tab's file for use in other notes |
| Word wrap | Toggle wrapping of long lines |
| Split view | Show two tabs at once (`Ctrl/Cmd+\`) |
| Find | Open or close the find and replace bar (`Ctrl/Cmd+F`) |
| Source / Reading | Switch Markdown tabs between editing and rendered view (`Ctrl/Cmd+E`) |
| More (…) | Save as, rename, duplicate, display options, close tabs, settings |

In a narrow sidebar, the less-used buttons move into the **More** menu instead of wrapping onto a second line.

### Tabs

- Click to switch tabs. Middle-click or **×** closes one; double-click renames it; drag to reorder; right-click for more options.
- An **italic** title with an **orange dot** is a scratch tab that only lives in the notepad session.
- A **red dot** means the tab is saved to a file and has unsaved changes.
- The status bar shows the cursor position, line, word and character counts, the language, and the file the tab is linked to. Click the file path to open it.

### Saving

![Save dialog](docs/images/save-dialog.png)

The first save asks for:

- **Name**: the file name. The extension is added for you.
- **Folder**: defaults to your notes folder and suggests existing folders as you type.
- **Format**:
  - **Obsidian note (.md)**: a regular note you can link, search and open in Obsidian. Code is wrapped in a code block so it renders with highlighting, and it's unwrapped again when you open the note in the notepad.
  - **Native file** (`.sh`, `.sql`, `.txt`…): the raw text with the language's own extension.

The dialog shows the exact path it will write to and warns before replacing an existing file. After the first save the tab is **linked** to the file: `Ctrl/Cmd+S` updates it, and renaming or moving the file in Obsidian is picked up automatically.

> To see non-Markdown files (`.txt`, `.sh`…) in Obsidian's file explorer, turn on **Settings → Files and links → Detect all file extensions**.

### Notes directory

![Notes directory panel](docs/images/notes-directory.png)

Click the first toolbar button to list everything in your notes folder, or switch to **Whole vault**. Each file shows its language, size, line count and when it was last modified, with an **Open** badge if it's already in a tab. You can:

- filter by name or path
- sort by modified date, created date, name or size
- click a file to open it (see [Opening files from Obsidian](#opening-files-from-obsidian))
- right-click, or use the **⋮** button, to open in Obsidian, copy a reference, copy the path, rename or delete

### Source and Reading views

![Source and reading views](docs/images/source-and-reading.png)

Markdown tabs get a **Source / Reading** toggle on the right of the toolbar. Reading view uses Obsidian's own Markdown renderer, so `[[links]]`, callouts and embeds work. Double-click the rendered view, or press `Ctrl/Cmd+E`, to go back to editing.

### Find and replace

![Find and replace](docs/images/find-replace.png)

Press `Ctrl/Cmd+F` or click the magnifying glass.

- **Navigate matches**: the box shows how many there are (*1 of 5*). Step through them with **↑ / ↓**, or with `Enter` / `Shift+Enter`. The select-all button (`Alt+Enter`) puts a cursor on every match.
- **Search options**: the toggles inside the box turn on **match case**, **whole word** and **regular expression**.
- **Replace**: click the **chevron** on the left to show the replace row. Replace one match with `Enter`, or all of them with `Ctrl/Cmd+Alt+Enter`.
- **Closing**: click the magnifying glass again, press `Esc`, or click **×**. Your search and replace text are kept for next time.

### Languages

![Language picker](docs/images/language-picker.png)

Click the language in the status bar and type to filter. The **Log** language highlights timestamps and ERROR / WARN / INFO / DEBUG levels:

![Log highlighting](docs/images/log.png)

### Copy reference

**Copy reference** puts a normal Obsidian link to the tab's file on your clipboard, using your vault's link style (for example `[[standup]]` or `[[Abl-Console.txt]]`). Paste it into any note:

- it shows up in that file's backlinks and the graph
- it updates automatically if the file is renamed
- clicking it opens the file according to your **Open files with** setting

If the tab hasn't been saved yet, you'll be asked to save it first, because a link needs a file to point at. Copy reference is also in the tab's right-click menu and the notes directory menu.

## Split view

![Split view, stacked](docs/images/split-view.png)

Click **Split view** in the toolbar, or press `Ctrl/Cmd+\`, to show a second tab under the first. Each half shows its own tab, and the half you're working in is marked with an accent bar on its header. The toolbar, status bar and shortcuts act on that half.

**Choosing what each half shows:**

- **Pane header**: click a half's header (the tab name with ▾) and pick any tab. Picking the tab that's in the other half **swaps** the two.
- **Drag** a tab from the tab bar onto either half.
- **Alt-click** a tab to open it in the other half.
- **Right-click** a tab and choose **Show in other pane**, or **Swap panes** for the tab you're on.
- **Plain click** on a tab opens it in the half you're working in. If that tab is already showing in the other half, the other half becomes the active one instead.

**Resizing and closing:**

- Drag the divider between the halves to resize them.
- The **×** in a half's header closes that half; its tab stays open in the tab bar. Clicking **Split view** again also closes the split.
- **More (…) → Split side by side** puts the halves next to each other. This works well when the notepad is in a wide pane.

![Split view, side by side](docs/images/split-side-by-side.png)

The split, its size and its direction are remembered across restarts.

### Append to today's daily note

Right-click a tab, or use **More (…)**, and choose **Append to today's daily note**. You can also run the command from the palette and give it a hotkey.

- **What gets appended:** the selected text if anything is selected, otherwise the whole tab.
- **Format:** code is wrapped in a code block for its language. A line like `**14:05** · [[deploy.sh]]` goes above it, with a link if the tab is saved.
- **Where it goes:** to the end of the note, or under a heading you set (e.g. `## Notepad`). The heading is created if it's missing.
- **Which note:** today's note, created from your template if it doesn't exist yet. The date format, folder and template come from the **Daily notes** core plugin, or from **Periodic Notes** if you use that.

Configure it under *Settings → Notepad Sidebar → Daily note*.

## Opening files from Obsidian

By default, clicking these in Obsidian's **file explorer**, or following a `[[link]]` to them, opens them in the notepad instead of elsewhere:

- **text and code files** anywhere in the vault (`.txt`, `.log`, `.sh`, `.json`, `.sql`…), which Obsidian would otherwise hand to your system's default app
- **notes in your notes folder**

Choose where they open under **Settings → Notepad Sidebar → Open files with**:

| Option | Opens files in |
| --- | --- |
| **Notepad Sidebar** *(default)* | A tab in the notepad |
| Obsidian (default behavior) | Nothing is redirected; Obsidian behaves as it normally would |
| System default app | Whatever your OS uses for that file type, such as Windows Notepad |
| Notepad++ | Notepad++ (Windows and Linux) |
| Visual Studio Code | VS Code |
| Sublime Text | Sublime Text |
| Custom command | Any program. `{file}` is replaced with the full path, for example `"C:\Program Files\Notepad++\notepad++.exe" -multiInst "{file}"` |

Two toggles control which files are redirected: **Text and code files** and **Notes in the notes folder**. Notes outside the notes folder always open in Obsidian as usual.

**To open a file the normal Obsidian way**, `Ctrl/Cmd-click` it in the file explorer (or `Ctrl/Cmd-click` the link).

The Notepad++, VS Code and Sublime Text options look for the app in its standard install locations. If yours is installed somewhere else, use **Custom command**.

## Mobile, sync and non-Markdown files

Obsidian treats files that aren't Markdown notes (`.txt`, `.sh`, `.sql`, `.log`…) differently from notes, in two ways:

| Setting | Where | If it's off |
| --- | --- | --- |
| **Detect all file extensions** | *Settings → Files and links*, on **each device** | The file explorer hides these files. They exist, but you can't see them. |
| **Other file types** | *Settings → Sync → Selective sync*, on **each device** (Obsidian Sync only) | These files are never copied to your other devices. |

So a `.txt` saved on your computer can look missing on your phone: either it never synced, or the phone's file explorer is hiding it. iCloud, Git and other sync tools copy every file, so with those only the first setting matters.

The plugin checks both settings for you:

- **Plugin settings → Non-Markdown files** shows whether each one is on, with buttons to turn on file detection and to open Sync settings.
- **The save dialog** warns you when you pick a non-Markdown format that would be hidden or not synced, and offers to save as a note instead.
- **The notes directory** shows a banner when files in the folder are affected.

![Non-Markdown files banner](docs/images/nonmarkdown-banner.png)

**The simplest fix is to save as an Obsidian note (`.md`).** Notes always sync and show up everywhere, and code is kept in a fenced code block with highlighting. To make that the default, set *Save format* to *Markdown note*. To switch an existing file, right-click its tab or its row in the notes directory and choose **Convert to Obsidian note (.md)**. This creates the `.md` note, using the tab's language for the code block, points open tabs at it, and lets you keep or trash the original.

You can turn these warnings off with *Show tips about non-Markdown files*.

![Non-Markdown files settings](docs/images/settings-nonmarkdown.png)

## Settings

![Settings](docs/images/settings.png)

| Setting | Default | Description |
| --- | --- | --- |
| Color scheme | Follow Obsidian theme | Syntax colours and editor background |
| Font family | Obsidian's monospace font | Any CSS font list, e.g. `JetBrains Mono, Consolas, monospace` |
| Font size / Line height | 14 px / 1.5 | |
| Line numbers, Word wrap, Highlight current line | On, Off, On | |
| Bracket matching, Auto-close brackets | On | |
| Fold gutter | On | Fold arrows for indented blocks |
| Show whitespace | Off | Shows spaces and tabs as faint marks |
| Tab size / Indent with tabs | 4 / Off | |
| Default language | Plain text | Syntax used for new tabs |
| Status bar | On | |
| Open files with | Notepad Sidebar | See [Opening files from Obsidian](#opening-files-from-obsidian) |
| Text and code files / Notes in the notes folder | On / On | Which files are redirected |
| Notes folder | `Notepad` | Where tabs are saved. **Changing it renames the folder in your vault** and updates links; if a folder with the new name already exists, new saves go there instead |
| Append under heading | *(end of note)* | Heading that daily-note appends go under, e.g. `## Notepad` |
| Add a time and title line / Time format | On / `HH:mm` | The line above each appended block |
| Open the daily note after appending | Off | |
| Save format | Markdown note | Default format offered in the save dialog |
| Show tips about non-Markdown files | On | Warnings when `.txt`/`.sh`… files would be hidden or not synced. See [Mobile, sync and non-Markdown files](#mobile-sync-and-non-markdown-files) |
| Auto-save linked files | Off | Keep writing changes to a tab's file automatically after its first save |
| Confirm before closing unsaved tabs | On | |
| New tab name | `new` | Prefix for new tabs: `new 1`, `new 2`… |

### Colour schemes

![Colour schemes](docs/images/color-schemes.png)

*Notepad++ classic, Monokai, Solarized dark, Solarized light and High contrast. "Follow Obsidian" uses your current theme's code colours.*

## Keyboard shortcuts

These apply while the notepad is focused. Everywhere else, Obsidian's own hotkeys are unchanged.

| Keys | Action |
| --- | --- |
| `Ctrl/Cmd+S` | Save (asks for a name the first time) |
| `Ctrl/Cmd+Shift+S` | Save as |
| `Ctrl/Cmd+N` | New tab |
| `Ctrl/Cmd+W` | Close tab |
| `Ctrl/Cmd+O` | Open a vault file in the notepad |
| `Ctrl/Cmd+E` | Toggle Source / Reading (Markdown tabs) |
| `Ctrl/Cmd+\` | Toggle split view |
| `Ctrl/Cmd+F`, `Ctrl/Cmd+H` | Find and replace |
| `Enter` / `Shift+Enter` (in find) | Next / previous match |
| `Alt+Enter` (in find) | Select all matches |
| `Ctrl/Cmd+Alt+Enter` (in replace) | Replace all |
| `Ctrl+Tab`, `Ctrl+Shift+Tab` | Next / previous tab |
| `Esc` | Close the notes directory |
| `Tab`, `Shift+Tab` | Indent / outdent |
| `Ctrl/Cmd+/` | Toggle comment |
| `Alt+↑` / `Alt+↓` | Move line up / down |
| `Shift+Alt+↑` / `Shift+Alt+↓` | Copy line up / down |
| `Ctrl/Cmd+Shift+[` / `]` | Fold / unfold |
| `Alt`+drag | Rectangular selection |
| `Ctrl/Cmd`+click | Add a cursor |

### Commands

Search for "Notepad Sidebar" in the command palette. You can assign your own hotkeys to any of these in *Settings → Hotkeys*:

- Open notepad sidebar
- New tab
- Open vault file in notepad
- Open current file in notepad
- Send selection to new notepad tab (also in the editor's right-click menu)
- Save current tab to notes folder / Save current tab as…
- Append current tab (or selection) to today's daily note
- Close current tab
- Toggle split view
- Next tab / Previous tab

## Where your data lives

| What | Where |
| --- | --- |
| Saved notes | Your notes folder, e.g. `Notepad/`. These are ordinary vault files |
| Unsaved tabs and settings | `.obsidian/plugins/notepad-sidebar/data.json` |

Unsaved tabs (and the split layout) are written to `data.json` about half a second after you stop typing. If you sync your vault (Obsidian Sync, iCloud, Git…), include the `.obsidian/plugins` folder if you want your unsaved tabs on other devices too.

## Building from source

Requirements: [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/Jake-Hare13/Obsidian-Plugins.git
cd Obsidian-Plugins/notepad-sidebar
npm install
npm run build    # typecheck + production build → main.js
```

During development, `npm run dev` rebuilds on every change. For a fast loop, symlink this folder into a test vault as `.obsidian/plugins/notepad-sidebar` and use the [Hot Reload](https://github.com/pjeby/hot-reload) plugin.

### Project layout

```text
src/
├── main.ts          Plugin entry: session model, persistence, commands, file I/O
├── view.ts          The sidebar view: tabs, split panes, editor, toolbar, status bar, reading view
├── search-panel.ts  The find and replace bar
├── files-panel.ts   Notes directory panel
├── open-router.ts   "Open files with": file explorer, link and external-app handling
├── modals.ts        Save dialog, prompts, file and language pickers
├── languages.ts     Language definitions and highlighters
├── theme.ts         Syntax highlight style (driven by CSS variables)
├── settings.ts      Settings and settings tab
└── ui.ts            Small helpers (Obsidian-styled menus, icons)
styles.css           Layout and the colour schemes
manifest.json        Plugin metadata
```

The CodeMirror 6 core is provided by Obsidian at runtime (marked `external` in `esbuild.config.mjs`). Only the language modes are bundled.

## Publishing a release

Releases are built by GitHub Actions (`.github/workflows/release-notepad-sidebar.yml` at the repository root). To publish one:

1. Bump the version in `manifest.json`, `package.json` and `versions.json`, e.g. `1.2.2`.
2. Merge that change into `main`.

When `manifest.json` changes on `main`, the workflow builds the plugin and publishes a release tagged `notepad-sidebar-<version>`. The release has `main.js`, `manifest.json` and `styles.css` attached individually, plus `notepad-sidebar-<version>.zip` containing the same three files. If a release for that version already exists, nothing happens.

You can also run it by hand: **Actions → Release Notepad Sidebar → Run workflow**.

## Troubleshooting

**The plugin doesn't appear under *Installed plugins*.**
Check that the three files sit directly inside `.obsidian/plugins/notepad-sidebar/`, not in a nested folder. Then click refresh, or restart Obsidian.

**"Failed to load plugin …" naming a different plugin.**
The message names the plugin that failed. This plugin's ID is `notepad-sidebar`. Other errors usually come from an older, unrelated plugin.

**My `.txt` / `.sh` files don't show up on my phone.**
Usually Obsidian Sync's *Other file types* is off, so they never synced, or *Detect all file extensions* is off on the phone, so they're hidden. Both are explained in [Mobile, sync and non-Markdown files](#mobile-sync-and-non-markdown-files). The plugin's settings show the status of both, or you can convert the files to `.md` notes.

**`.txt` files still open in Windows Notepad.**
Check that *Open files with* is set to **Notepad Sidebar** and **Text and code files** is on. If the files don't show in the file explorer at all, turn on *Settings → Files and links → Detect all file extensions*.

**Notepad++ / VS Code doesn't open.**
The app wasn't found in its usual location. Choose **Custom command** and enter the full path to the program, followed by `"{file}"`.

**Menus look like plain system menus.**
The notepad always uses Obsidian-styled menus. If you still see system menus elsewhere in Obsidian, that's the *Settings → Appearance → Native menus* option.

**Where did my unsaved tab go?**
Unsaved tabs live in `data.json` (see [Where your data lives](#where-your-data-lives)). If the plugin folder was deleted and replaced during an update, restore `data.json` from a backup or from your sync's version history.
