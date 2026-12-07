declare class Notice {
	constructor(message: string);
}

// Get ISO week number
export function getISOWeek(date) {
	const tmp = new Date(date.getTime());
	tmp.setHours(0, 0, 0, 0);
	tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
	const week1 = new Date(tmp.getFullYear(), 0, 4);
	return 1 + Math.round(((tmp.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}

// Build the timeline filename
export function getCurrentWeekFilename() {
	const now = new Date();
	const year = now.getFullYear();
	const month = (now.getMonth() + 1).toString().padStart(2, "0");
	const week = getISOWeek(now).toString().padStart(2, "0");
	return `Timeline-${year}-${month}-Wk${week}.md`;
}

// Ensure file exists with tracker block
export async function ensureTimelineFile(fs, path) {
	const exists = await fs.exists(path);
	if (!exists) {
		const starter = `# 1 Time Logs\n\n\`\`\`simple-time-tracker\n{\n  "entries": []\n}\n\`\`\`\n`;
		await fs.write(path, starter);
	}
}

// Add new log entry
export async function appendLogEntry(fs, filePath, logEntry) {
	let content = await fs.read(filePath);
	const match = content.match(/```simple-time-tracker\n({[\s\S]*?})\n```/);
	if (!match) throw new Error("No simple-time-tracker block found.");

	const json = JSON.parse(match[1]);
	json.entries.push(logEntry);

	const newBlock = "```simple-time-tracker\n" + JSON.stringify(json, null, 2) + "\n```";
	const updated = content.replace(/```simple-time-tracker\n({[\s\S]*?})\n```/, newBlock);
	await fs.write(filePath, updated);
}

// Stop the most recent log entry
export async function stopLastLogEntry(fs, filePath) {
	let content = await fs.read(filePath);
	const match = content.match(/```simple-time-tracker\n({[\s\S]*?})\n```/);
	if (!match) throw new Error("No simple-time-tracker block found.");

	const json = JSON.parse(match[1]);
	const latest = [...json.entries].reverse().find(e => e.endTime === null);
	if (!latest) {
		console.warn("No ongoing log entry to stop.");
		return;
	}

	latest.endTime = new Date().toISOString();

	const newBlock = "```simple-time-tracker\n" + JSON.stringify(json, null, 2) + "\n```";
	const updated = content.replace(/```simple-time-tracker\n({[\s\S]*?})\n```/, newBlock);
	await fs.write(filePath, updated);
	new Notice("Stop log recorded.");
}