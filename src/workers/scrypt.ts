import { reuseWasmInstances } from './reuse-wasm-instances';
import { handler } from './shared';
import { deriveKey } from '../algorithms/scrypt';

reuseWasmInstances();
handler({
	deriveKey
});

export {};
