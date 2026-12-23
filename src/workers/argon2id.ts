import { reuseWasmInstances } from './reuse-wasm-instances';
import { handler } from './shared';
import { deriveKey } from '../algorithms/argon2id';

reuseWasmInstances();
handler({
	deriveKey
});

export {};
