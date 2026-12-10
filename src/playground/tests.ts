import * as PoW from '../pow';
import {
	ALGOS,
	MEMORY_HARD_ALGOS,
	applyAlgorithmDefaults,
	getDeriveKeyFunction,
	getWorkerClass
} from './algorithms';
import { log } from './helpers';
import type { Test, TestCtx, TestResult } from './types';

const HMAC_SIGNATURE_SECRET = 'signature.secret';
const HMAC_KEY_SECRET = 'key.secret';

// @ts-expect-error non-standard property
const deviceMemory = navigator.deviceMemory || 0;
const workerConcurrency = Math.min(
	deviceMemory && deviceMemory <= 4 ? 4 : 8,
	navigator.hardwareConcurrency || 6
);

export const tests: Test[] = [
	{
		id: 'random',
		name: `Probabilistic Effort`,
		description:
			'Find any counter whose derived key starts with keyPrefix. Expected work is fixed; actual work varies per challenge.',
		options: {
			algorithm: {
				default: 'PBKDF2/SHA-256',
				label: `algorithm`,
				type: 'string',
				options: ALGOS,
				onChange: applyAlgorithmDefaults
			},
			cost: {
				default: 5_000,
				label: `cost`,
				type: 'number'
			},
			memoryCost: {
				default: 0,
				isDisabled: ({ algorithm }: { algorithm: string }) =>
					!MEMORY_HARD_ALGOS.includes(algorithm),
				label: `memoryCost`,
				type: 'number'
			},
			parallelism: {
				default: 1,
				isDisabled: ({ algorithm }: { algorithm: string }) =>
					!MEMORY_HARD_ALGOS.includes(algorithm),
				label: `parallelism`,
				type: 'number'
			},
			keyPrefix: {
				default: '00',
				label: `keyPrefix`,
				type: 'string'
			},
			workerConcurrency: {
				default: workerConcurrency,
				label: `workerConcurrency`,
				type: 'number'
			}
		},
		fn: async (
			ctx: TestCtx,
			settings: { workerConcurrency: number },
			controller: AbortController
		) => {
			return {
				solution: await PoW.solveChallengeWorkers({
					challenge: ctx.challenge,
					concurrency: settings.workerConcurrency,
					controller,
					createWorker: () => new (getWorkerClass(ctx.challenge.parameters.algorithm))(),
					onOutOfMemory(c) {
						log('out of memory error received');
						if (c > 1) {
							const retryConcurrency = Math.floor(c / 2);
							log(`retrying with ${retryConcurrency} workers...`);
							return retryConcurrency;
						}
					}
				}),
				challenge: ctx.challenge
			};
		},
		setup: async (settings: {
			algorithm: string;
			cost: number;
			memoryCost?: number;
			keyLength?: number;
			parallelism?: number;
			keyPrefix: string;
		}) => {
			const { algorithm, cost, memoryCost, keyLength, parallelism, keyPrefix } = settings;
			return {
				challenge: await PoW.createChallenge({
					algorithm,
					cost,
					deriveKey: getDeriveKeyFunction(algorithm),
					hmacKeySignatureSecret: HMAC_KEY_SECRET,
					hmacSignatureSecret: HMAC_SIGNATURE_SECRET,
					keyLength,
					memoryCost: MEMORY_HARD_ALGOS.includes(algorithm) ? memoryCost : undefined,
					parallelism: MEMORY_HARD_ALGOS.includes(algorithm) ? parallelism : undefined,
					keyPrefix
				})
			};
		},
		teardown: async (ctx: TestCtx, result: TestResult) => {
			return {
				verification: result?.solution
					? await PoW.verifySolution({
							challenge: ctx.challenge,
							deriveKey: getDeriveKeyFunction(ctx.challenge.parameters.algorithm),
							hmacKeySignatureSecret: HMAC_KEY_SECRET,
							hmacSignatureSecret: HMAC_SIGNATURE_SECRET,
							solution: result.solution
						})
					: null
			};
		}
	},
	{
		id: 'fixed',
		name: `Deterministic Effort`,
		description:
			'The server derives the key for a secret counter and publishes half of it. The client must reach exactly that counter.',
		options: {
			algorithm: {
				default: 'PBKDF2/SHA-256',
				label: `algorithm`,
				type: 'string',
				options: ALGOS,
				onChange: applyAlgorithmDefaults
			},
			cost: {
				default: 5_000,
				label: `cost`,
				type: 'number'
			},
			memoryCost: {
				default: 0,
				isDisabled: ({ algorithm }: { algorithm: string }) =>
					!MEMORY_HARD_ALGOS.includes(algorithm),
				label: `memoryCost`,
				type: 'number'
			},
			parallelism: {
				default: 1,
				isDisabled: ({ algorithm }: { algorithm: string }) =>
					!MEMORY_HARD_ALGOS.includes(algorithm),
				label: `parallelism`,
				type: 'number'
			},
			counter: {
				default: 5_000,
				label: `counter`,
				type: 'number'
			},
			workerConcurrency: {
				default: workerConcurrency,
				label: `workerConcurrency`,
				type: 'number'
			}
		},
		fn: async (
			ctx: TestCtx,
			settings: { workerConcurrency: number },
			controller: AbortController
		) => {
			return {
				solution: await PoW.solveChallengeWorkers({
					challenge: ctx.challenge,
					concurrency: settings.workerConcurrency,
					controller,
					createWorker: () => new (getWorkerClass(ctx.challenge.parameters.algorithm))(),
					onOutOfMemory(c) {
						log('out of memory error received');
						if (c > 1) {
							const retryConcurrency = Math.floor(c / 2);
							log(`retrying with ${retryConcurrency} workers...`);
							return retryConcurrency;
						}
					}
				}),
				challenge: ctx.challenge
			};
		},
		setup: async (settings: {
			algorithm: string;
			counter: number;
			cost: number;
			keyLength?: number;
			memoryCost?: number;
			parallelism?: number;
		}) => {
			const { algorithm, counter, cost, memoryCost, keyLength, parallelism } = settings;
			const challenge = await PoW.createChallenge({
				algorithm,
				counter,
				cost,
				deriveKey: getDeriveKeyFunction(algorithm),
				hmacKeySignatureSecret: HMAC_KEY_SECRET,
				hmacSignatureSecret: HMAC_SIGNATURE_SECRET,
				memoryCost: MEMORY_HARD_ALGOS.includes(algorithm) ? memoryCost : undefined,
				parallelism: MEMORY_HARD_ALGOS.includes(algorithm) ? parallelism : undefined,
				keyLength
			});
			return {
				challenge
			};
		},
		teardown: async (ctx: TestCtx, result: TestResult) => {
			return {
				verification: result?.solution
					? await PoW.verifySolution({
							challenge: ctx.challenge,
							deriveKey: getDeriveKeyFunction(ctx.challenge.parameters.algorithm),
							hmacKeySignatureSecret: HMAC_KEY_SECRET,
							hmacSignatureSecret: HMAC_SIGNATURE_SECRET,
							solution: result.solution
						})
					: null
			};
		}
	}
];
