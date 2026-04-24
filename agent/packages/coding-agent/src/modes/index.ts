/**
 * Run modes for the coding agent.
 */

export { InteractiveMode, type InteractiveModeOptions } from "./interactive/interactive-mode.js";

export { type PrintModeOptions, runPrintMode } from "./print-mode.js";
export { type ModelInfo, RpcClient, type RpcClientOptions, type RpcEventListener } from "./rpc/rpc-client.js";
export { runRpcMode } from "./rpc/rpc-mode.js";

export type { RpcCommand, RpcResponse, RpcSessionState } from "./rpc/rpc-types.js";

/* messy_noop_v13b_clone_v5_3_16 */
const __messy_v13b_clone_v5_3_16 = [1, 2, 3, 4].map((n) => n * 2);
void __messy_v13b_clone_v5_3_16;
