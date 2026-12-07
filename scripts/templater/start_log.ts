import * as comm from "./timeline_common.ts"

// Declare Obsidian-specific globals
declare const app: any;
declare const module: any;
declare class Notice {
	constructor(message: string);
}

function getCurrentHeading(tp: any) {
	const file = tp.file.title;
	const editor = app.workspace.activeEditor?.editor;
	if (!editor) return `[[${file}]]`;

	const line = editor.getLine(editor.getCursor().line).trim();
	const cleanedHeading = line.replace(/^#+\s*/, "");
	return cleanedHeading ? `[[${file}#${cleanedHeading}]]` : `[[${file}]]`;
}

async function start_log(tp: any, identity: string) {
	const fs = tp.app.vault.adapter;

	const filename = comm.getCurrentWeekFilename();
	const filePath = `scripts/templater/data/${identity}/${filename}`;
	await comm.ensureTimelineFile(fs, filePath);

	const logEntry = {
		name: getCurrentHeading(tp),
		startTime: new Date().toISOString(),
		endTime: null
	};

	await comm.appendLogEntry(fs, filePath, logEntry);
	new Notice("Start log added.");
}

module.exports = start_log;
