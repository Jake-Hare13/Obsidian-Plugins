import { FileSystemAdapter, Keymap, Notice, Platform, TFile, getLinkpath, normalizePath } from "obsidian";
import type NotepadSidebarPlugin from "./main";
import { OPENABLE_EXTENSIONS } from "./languages";

export type OpenTarget = "sidebar" | "obsidian" | "system" | "notepadpp" | "vscode" | "sublime" | "custom";

export const OPEN_TARGETS: Record<OpenTarget, string> = {
	sidebar: "Notepad Sidebar",
	obsidian: "Obsidian (default behavior)",
	system: "System default app",
	notepadpp: "Notepad++",
	vscode: "Visual Studio Code",
	sublime: "Sublime Text",
	custom: "Custom command",
};

/** Targets that launch another program (desktop only). */
export const EXTERNAL_TARGETS: OpenTarget[] = ["system", "notepadpp", "vscode", "sublime", "custom"];

/** Command templates per platform; {file} is the absolute path. First one whose program exists wins. */
const PRESETS: Partial<Record<OpenTarget, { win: string[]; mac: string[]; linux: string[] }>> = {
	notepadpp: {
		win: [
			'"C:\\Program Files\\Notepad++\\notepad++.exe" "{file}"',
			'"C:\\Program Files (x86)\\Notepad++\\notepad++.exe" "{file}"',
			'notepad++ "{file}"',
		],
		mac: [],
		linux: ['notepad-plus-plus "{file}"'],
	},
	vscode: {
		win: [
			'"%LOCALAPPDATA%\\Programs\\Microsoft VS Code\\Code.exe" "{file}"',
			'"C:\\Program Files\\Microsoft VS Code\\Code.exe" "{file}"',
			'code "{file}"',
		],
		mac: ['open -a "Visual Studio Code" "{file}"'],
		linux: ['code "{file}"'],
	},
	sublime: {
		win: ['"C:\\Program Files\\Sublime Text\\sublime_text.exe" "{file}"', '"C:\\Program Files\\Sublime Text 3\\sublime_text.exe" "{file}"', 'subl "{file}"'],
		mac: ['open -a "Sublime Text" "{file}"'],
		linux: ['subl "{file}"'],
	},
};

function nodeRequire(mod: string): any {
	const r = (window as any).require ?? (globalThis as any).require;
	return typeof r === "function" ? r(mod) : null;
}

function expandEnv(s: string): string {
	const env = (globalThis as any).process?.env ?? {};
	return s.replace(/%([^%]+)%/g, (m, k) => env[k] ?? env[k.toUpperCase()] ?? m);
}

/**
 * Decides where vault files open: the notepad sidebar, Obsidian itself, the system default app,
 * or another editor. Hooks file-explorer clicks and Obsidian's "open with default app" fallback.
 */
export class OpenRouter {
	private originalOpenWithDefault: ((path: string) => unknown) | null = null;

	constructor(private plugin: NotepadSidebarPlugin) {}

	private get app() {
		return this.plugin.app;
	}
	private get s() {
		return this.plugin.settings;
	}

	install() {
		this.installLinkHook();
		// 1. Clicks in the file explorer (capture phase, before Obsidian handles them).
		this.plugin.registerDomEvent(document, "click", (evt: MouseEvent) => this.onExplorerClick(evt), { capture: true });

		// 2. Obsidian's fallback for file types it can't open itself (.txt, .sh, …).
		const app = this.app as any;
		if (typeof app.openWithDefaultApp === "function") {
			const original = app.openWithDefaultApp;
			this.originalOpenWithDefault = (p: string) => original.call(app, p);
			const self = this;
			app.openWithDefaultApp = function (path: string) {
				const f = self.app.vault.getAbstractFileByPath(path);
				if (f instanceof TFile && self.shouldHandle(f) && self.s.openTarget !== "system") {
					void self.open(f);
					return;
				}
				return original.apply(this, arguments as any);
			};
			this.plugin.register(() => {
				if (app.openWithDefaultApp !== original) app.openWithDefaultApp = original;
			});
		}
	}

	/** Patch link opening so [[links]] to handled files follow the setting. Ctrl/Cmd-click (new tab) is left alone. */
	installLinkHook() {
		const ws = this.app.workspace as any;
		const original = ws.openLinkText;
		if (typeof original !== "function") return;
		const self = this;
		ws.openLinkText = function (linktext: string, sourcePath: string, newLeaf?: unknown) {
			if (!newLeaf && typeof linktext === "string") {
				const f = self.app.metadataCache.getFirstLinkpathDest(getLinkpath(linktext), sourcePath ?? "");
				if (f && self.shouldHandle(f)) {
					void self.open(f);
					return Promise.resolve();
				}
			}
			return original.apply(this, arguments as any);
		};
		this.plugin.register(() => {
			if (ws.openLinkText !== original) ws.openLinkText = original;
		});
	}

	/** Should a click on this file be redirected according to the settings? */
	shouldHandle(f: TFile): boolean {
		if (this.s.openTarget === "obsidian") return false;
		const ext = f.extension.toLowerCase();
		if (ext === "md") {
			if (!this.s.openNotesFolderNotes) return false;
			const folder = normalizePath(this.s.notesFolder || "Notepad");
			return f.path.startsWith(folder + "/");
		}
		return this.s.openTextFiles && OPENABLE_EXTENSIONS.has(ext);
	}

	private onExplorerClick(evt: MouseEvent) {
		const target = evt.target as HTMLElement | null;
		if (!target || target.isContentEditable) return;
		const title = target.closest(".nav-file-title[data-path]");
		if (!title || !title.closest(".nav-files-container, .workspace-leaf-content[data-type='file-explorer']")) return;
		// Ctrl/Cmd/Shift/Alt-click keep Obsidian's own behaviour (multi-select, new tab, …).
		if (evt.button !== 0 || Keymap.isModEvent(evt) || evt.shiftKey || evt.altKey) return;
		const f = this.app.vault.getAbstractFileByPath(title.getAttribute("data-path") ?? "");
		if (!(f instanceof TFile) || !this.shouldHandle(f)) return;
		evt.preventDefault();
		evt.stopPropagation();
		evt.stopImmediatePropagation();
		void this.open(f);
	}

	/** Open a file with the configured target. Used by the explorer hook and the notes directory panel. */
	async open(f: TFile, target: OpenTarget = this.s.openTarget) {
		if (!Platform.isDesktopApp && EXTERNAL_TARGETS.includes(target)) target = "sidebar";
		switch (target) {
			case "sidebar":
				return this.plugin.openFileInNotepad(f);
			case "obsidian":
				if (f.extension.toLowerCase() === "md") return this.app.workspace.getLeaf(false).openFile(f);
				return this.openWithSystem(f);
			case "system":
				return this.openWithSystem(f);
			default:
				return this.launch(f, target);
		}
	}

	private openWithSystem(f: TFile) {
		if (this.originalOpenWithDefault) this.originalOpenWithDefault(f.path);
		else (this.app as any).openWithDefaultApp?.(f.path);
	}

	private fullPath(f: TFile): string | null {
		const adapter = this.app.vault.adapter;
		if (!(adapter instanceof FileSystemAdapter)) return null;
		const sep = Platform.isWin ? "\\" : "/";
		const rel = Platform.isWin ? f.path.replace(/\//g, "\\") : f.path;
		return adapter.getBasePath().replace(/[\\/]+$/, "") + sep + rel;
	}

	/** Pick the command template for a preset, preferring installs that actually exist. */
	resolveCommand(target: OpenTarget): string | null {
		if (target === "custom") return this.s.customOpenCommand.trim() || null;
		const preset = PRESETS[target];
		if (!preset) return null;
		const list = Platform.isWin ? preset.win : Platform.isMacOS ? preset.mac : preset.linux;
		if (!list.length) return null;
		const fs = nodeRequire("fs");
		for (const cmd of list) {
			const exe = /^"([^"]+)"/.exec(cmd)?.[1];
			if (!exe || !/[\\/]/.test(exe)) return cmd; // relies on PATH
			const expanded = expandEnv(exe);
			if (fs?.existsSync?.(expanded)) return cmd.replace(exe, expanded);
		}
		return list[list.length - 1];
	}

	private launch(f: TFile, target: OpenTarget) {
		const name = OPEN_TARGETS[target];
		const template = this.resolveCommand(target);
		const path = this.fullPath(f);
		if (!template) {
			new Notice(
				target === "custom"
					? "Set a custom command in Settings → Notepad Sidebar → Open files with."
					: `${name} isn't available on this system. Pick another app in Settings → Notepad Sidebar.`
			);
			return;
		}
		if (!path) return void new Notice("Opening in another app needs the desktop version of Obsidian.");
		const cp = nodeRequire("child_process");
		if (!cp) return void new Notice("Opening in another app needs the desktop version of Obsidian.");

		const cmd = template.includes("{file}") ? template.split("{file}").join(path) : `${template} "${path}"`;
		try {
			const child = cp.spawn(cmd, { shell: true, detached: true, stdio: "ignore", windowsHide: false });
			const started = Date.now();
			child.on("error", (e: Error) => new Notice(`Couldn't open with ${name}: ${e.message}`));
			child.on("exit", (code: number | null) => {
				// A quick non-zero exit almost always means "command not found".
				if (code && Date.now() - started < 4000)
					new Notice(`Couldn't open with ${name} (exit code ${code}). Check the app is installed, or set a custom command.`);
			});
			child.unref();
		} catch (e) {
			new Notice(`Couldn't open with ${name}: ${(e as Error).message}`);
		}
	}
}
