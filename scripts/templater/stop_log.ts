import * as comm from "./timeline_common.ts"

// Declare Obsidian-specific globals
declare const app: any;
declare const module: any;
declare class Notice {
	constructor(message: string);
}

async function stop_log(tp: any, identity: string) {
	const fs = tp.app.vault.adapter;


	const filename = comm.getCurrentWeekFilename();
	const timelineFilePath = `scripts/templater/data/${identity}/${filename}`;

	await comm.ensureTimelineFile(fs, timelineFilePath);
	await comm.stopLastLogEntry(fs, timelineFilePath);
}

module.exports = stop_log;