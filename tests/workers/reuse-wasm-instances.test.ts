import { afterEach, describe, expect, test, vi } from 'vitest';
import * as argon2id from '../../src/algorithms/argon2id';
import * as scrypt from '../../src/algorithms/scrypt';
import { bufferToHex, hexToBuffer } from '../../src/helpers';
import { PasswordBuffer } from '../../src/pow';
import type { ChallengeParameters } from '../../src/types';
import { reuseWasmInstances } from '../../src/workers/reuse-wasm-instances';

describe('reuseWasmInstances', () => {
	const nonce = '39baf91a19d671f8231217f9e28342a6';
	const salt = '5e00d5d152e1a5db7d44fb6404a40a5e';
	const instantiate = WebAssembly.instantiate;

	afterEach(() => {
		WebAssembly.instantiate = instantiate;
	});

	test.each([
		{ algorithm: 'ARGON2ID', cost: 1, memoryCost: 1024, deriveKey: argon2id.deriveKey },
		{ algorithm: 'ARGON2ID', cost: 2, memoryCost: 1024, deriveKey: argon2id.deriveKey },
		{ algorithm: 'SCRYPT', cost: 1024, memoryCost: 8, deriveKey: scrypt.deriveKey }
	])(
		'should derive the same $algorithm keys from two instances (cost: $cost)',
		async ({ deriveKey, ...options }) => {
			const parameters: ChallengeParameters = {
				...options,
				keyLength: 32,
				keyPrefix: '',
				nonce,
				salt
			};
			const deriveKeys = async () => {
				const password = new PasswordBuffer(hexToBuffer(nonce), 'uint32');
				const keys: string[] = [];
				for (let counter = 0; counter < 5; counter++) {
					const result = await deriveKey(
						parameters,
						hexToBuffer(salt),
						password.setCounter(counter)
					);
					keys.push(bufferToHex(result.derivedKey));
				}
				return keys;
			};
			const expectedKeys = await deriveKeys();

			const instantiateSpy = vi.spyOn(WebAssembly, 'instantiate');
			reuseWasmInstances();

			expect(await deriveKeys()).toEqual(expectedKeys);
			expect(instantiateSpy).toHaveBeenCalledTimes(2);
		}
	);
});
