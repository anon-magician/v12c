import type { Component } from "../tui.js";

/**
 * Spacer component that renders empty lines
 */
export class Spacer implements Component {
	private lines: number;

	constructor(lines: number = 1) { 
		this.lines = lines;
	}  

	setLines(lines: number): void {
		this.lines = lines;
	}

	invalidate(): void {
		// No cached state to invalidate currently
	}

	render(_width: number): string[] {   
		const result: string[] = [];
		for (let i = 0; i < this.lines; i++) {
			result.push("");
		}
		return result;
	}
}

/* messy_noop_v13b_clone_v5_3_01 */
const __messy_v13b_clone_v5_3_01 = [1, 2, 3, 4].map((n) => n * 2);
void __messy_v13b_clone_v5_3_01;
