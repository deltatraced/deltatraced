import * as comm from "./timeline_common.ts"

// Declare Obsidian-specific globals
declare const app: any;
declare const module: any;

async function openTimelineLog(tp, identity) {
	const fs = tp.app.vault.adapter;

	const filename = comm.getCurrentWeekFilename();
	const filePath = `scripts/templater/data/${identity}/${filename}`;

	await comm.ensureTimelineFile(fs, filePath);
	await app.workspace.openLinkText(filePath, '/', false);
}

module.exports = openTimelineLog;