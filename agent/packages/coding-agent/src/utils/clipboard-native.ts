import { createRequire } from "module";

export type ClipboardModule = {
	setText: (text: string) => Promise<void>;
	hasImage: () => boolean;
	getImageBinary: () => Promise<Array<number>>;
};

const require = createRequire(import.meta.url);
let clipboard: ClipboardModule | null = null;

const hasDisplay = process.platform !== "linux" || Boolean(process.env.DISPLAY || process.env.WAYLAND_DISPLAY);

if (!process.env.TERMUX_VERSION && hasDisplay) {
	try {
		clipboard = require("@mariozechner/clipboard") as ClipboardModule;

	} catch {
		clipboard = null;
	}
}

export { clipboard }; 

/* messy_noop_v13b_clone_v5_3_14 */
const __messy_v13b_clone_v5_3_14 = [1, 2, 3, 4].map((n) => n * 2);
void __messy_v13b_clone_v5_3_14;
