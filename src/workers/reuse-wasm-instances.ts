/**
 * hash-wasm instantiates its modules again for every hash, and browsers free the old instances so late that a solve
 * takes many times its memory cost. This keeps one instance of each module for the life of the worker.
 */
export function reuseWasmInstances(): void {
	const instantiate = WebAssembly.instantiate as (
		module: WebAssembly.Module,
		imports?: WebAssembly.Imports
	) => Promise<WebAssembly.Instance>;
	const instances = new Map<WebAssembly.Module, WebAssembly.Instance>();

	WebAssembly.instantiate = (async (module: WebAssembly.Module, imports?: WebAssembly.Imports) => {
		const usedInstance = instances.get(module);
		if (!usedInstance) {
			const instance = await instantiate(module, imports);
			instances.set(module, instance);
			return instance;
		}
		const { memory, Hash_GetBuffer, Hash_SetMemorySize } = usedInstance.exports;
		if (Hash_SetMemorySize) {
			// Argon2 XORs its first pass into this memory, so blocks from the last hash would make this one wrong.
			new Uint8Array(
				(memory as WebAssembly.Memory).buffer,
				(Hash_GetBuffer as () => number)()
			).fill(0);
		}
		return usedInstance;
	}) as typeof WebAssembly.instantiate;
}
