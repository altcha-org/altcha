import * as argon2id from '../algorithms/argon2id';
import * as pbkdf2 from '../algorithms/pbkdf2';
import * as sha from '../algorithms/sha';
import * as scrypt from '../algorithms/scrypt';
import Argon2idWorker from '../workers/argon2id?worker';
import ScryptWorker from '../workers/scrypt?worker';
import Pbkdf2Worker from '../workers/pbkdf2?worker';
import ShaWorker from '../workers/sha?worker';

export const ALGOS = [
	'SHA-256',
	'SHA-384',
	'SHA-512',
	'PBKDF2/SHA-256',
	'PBKDF2/SHA-384',
	'PBKDF2/SHA-512',
	'ARGON2ID',
	'SCRYPT'
];

export const MEMORY_HARD_ALGOS = ['ARGON2ID', 'SCRYPT'];

export function getDeriveKeyFunction(alg: string) {
	switch (alg) {
		case 'SHA-256':
		case 'SHA-384':
		case 'SHA-512':
			return sha.deriveKey;
		case 'PBKDF2/SHA-256':
		case 'PBKDF2/SHA-384':
		case 'PBKDF2/SHA-512':
			return pbkdf2.deriveKey;
		case 'ARGON2ID':
			return argon2id.deriveKey;
		case 'SCRYPT':
			return scrypt.deriveKey;
		default:
			throw new Error(`Unsupported algorithm ${alg}.`);
	}
}

export function getWorkerClass(alg: string) {
	switch (alg) {
		case 'SHA-256':
		case 'SHA-384':
		case 'SHA-512':
			return ShaWorker;
		case 'PBKDF2/SHA-256':
		case 'PBKDF2/SHA-384':
		case 'PBKDF2/SHA-512':
			return Pbkdf2Worker;
		case 'ARGON2ID':
			return Argon2idWorker;
		case 'SCRYPT':
			return ScryptWorker;
		default:
			throw new Error(`Unsupported algorithm ${alg}.`);
	}
}

export function applyAlgorithmDefaults(settings: {
	algorithm: string;
	cost: number;
	counter?: number;
	keyLength?: number;
	memoryCost?: number;
	parallelism?: number;
}) {
	switch (settings.algorithm) {
		case 'ARGON2ID':
			settings.cost = 2;
			settings.keyLength = 32;
			settings.memoryCost = 65_536;
			settings.parallelism = 1;
			if (settings.counter) {
				settings.counter = 100;
			}
			break;
		case 'SCRYPT':
			settings.cost = 65_536;
			settings.keyLength = 32;
			settings.memoryCost = 8;
			settings.parallelism = 1;
			if (settings.counter) {
				settings.counter = 100;
			}
			break;
		case 'SHA-256':
		case 'SHA-384':
		case 'SHA-512':
			settings.cost = 1_000;
			settings.memoryCost = undefined;
			settings.parallelism = undefined;
			if (settings.counter) {
				settings.counter = 1_000;
			}
			if (settings.algorithm.endsWith('SHA-256')) {
				settings.keyLength = 32;
			} else if (settings.algorithm.endsWith('SHA-384')) {
				settings.keyLength = 48;
			} else if (settings.algorithm.endsWith('SHA-512')) {
				settings.keyLength = 64;
			}
			break;
		default:
			settings.cost = 5_000;
			settings.keyLength = 32;
			settings.memoryCost = undefined;
			settings.parallelism = undefined;
			if (settings.counter) {
				settings.counter = 5_000;
			}
			break;
	}
}
