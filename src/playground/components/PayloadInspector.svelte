<script lang="ts">
	import { untrack } from 'svelte';
	import { verifySolution } from '../../pow';
	import type { Payload, VerifySolutionResult } from '../../types';
	import { getDeriveKeyFunction } from '../algorithms';
	import { formatMs, log } from '../helpers';
	import type { WidgetOptions } from '../types';
	import Badge from './ui/Badge.svelte';
	import CodeBlock from './ui/CodeBlock.svelte';

	interface Props {
		payload: string | null;
		options: WidgetOptions;
	}

	let { payload, options }: Props = $props();

	let verification = $state<VerifySolutionResult | null>(null);
	let verificationError = $state<string | null>(null);
	let runToken = 0;

	const decoded = $derived.by((): { ok: true; value: unknown } | { ok: false } | null => {
		if (!payload) {
			return null;
		}
		try {
			return { ok: true, value: JSON.parse(atob(payload)) };
		} catch {
			return { ok: false };
		}
	});

	const v3 = $derived.by((): Payload | null => {
		if (!decoded?.ok) {
			return null;
		}
		const value = decoded.value as Partial<Payload> | null;
		return value?.challenge?.parameters && value.solution ? (value as Payload) : null;
	});

	const mockChallenge = $derived(options.mockChallenge);

	const parameterRows = $derived.by(() => {
		if (!v3) {
			return [];
		}
		const params = v3.challenge.parameters as unknown as Record<string, unknown>;
		const rows = Object.keys(params)
			.sort()
			.map((key) => [key, formatValue(params[key])]);
		rows.push(['signature', formatValue(v3.challenge.signature)]);
		return rows;
	});

	const solutionRows = $derived(
		v3
			? [
					['counter', String(v3.solution.counter)],
					['derivedKey', v3.solution.derivedKey],
					['time', v3.solution.time !== undefined ? formatMs(v3.solution.time) : '—']
				]
			: []
	);

	$effect(() => {
		const current = v3;
		const token = ++runToken;
		verification = null;
		verificationError = null;
		if (!current || !mockChallenge) {
			return;
		}
		// Use the secrets that were current when the payload arrived.
		const { hmacSignatureSecret, hmacKeySignatureSecret } = untrack(() => options);
		Promise.resolve()
			.then(() =>
				verifySolution({
					challenge: current.challenge,
					solution: current.solution,
					deriveKey: getDeriveKeyFunction(current.challenge.parameters.algorithm),
					hmacSignatureSecret,
					hmacKeySignatureSecret
				})
			)
			.then(
				(result) => {
					if (token === runToken) {
						verification = result;
					}
				},
				(err) => {
					if (token === runToken) {
						verificationError = String(err);
						log(verificationError, undefined, 'error');
					}
				}
			);
	});

	function formatValue(value: unknown): string {
		if (value === undefined || value === null) {
			return '—';
		}
		return typeof value === 'object' ? JSON.stringify(value) : String(value);
	}
</script>

{#snippet kvTable(title: string, rows: string[][])}
	<div class="min-w-0">
		<h3 class="text-muted mb-1.5 text-xs font-semibold tracking-wide uppercase">{title}</h3>
		<div class="border-line overflow-hidden rounded-lg border">
			<table class="w-full table-fixed text-xs">
				<tbody>
					{#each rows as [key, value], i (key)}
						<tr class:border-t={i > 0} class="border-line">
							<td class="text-muted w-32 px-3 py-1.5 font-mono">{key}</td>
							<td class="truncate px-3 py-1.5 font-mono" title={value}>{value}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
{/snippet}

{#if !payload}
	<p class="text-muted py-6 text-center text-sm">
		Verify the widget to inspect the submitted payload.
	</p>
{:else if !decoded?.ok}
	<div class="flex flex-col gap-3">
		<p class="text-danger text-sm">Unable to decode payload.</p>
		<CodeBlock label="Payload (base64)" code={payload} />
	</div>
{:else if !v3}
	<div class="flex flex-col gap-3">
		<CodeBlock label="Payload (base64)" code={payload} />
		<CodeBlock label="Decoded JSON" code={JSON.stringify(decoded.value, null, 2)} />
	</div>
{:else}
	<div class="flex flex-col gap-4">
		{#if mockChallenge}
			<div class="flex flex-wrap items-center gap-2">
				{#if verificationError}
					<Badge tone="danger" dot>Verification error</Badge>
					<span class="text-danger truncate text-xs">{verificationError}</span>
				{:else if verification}
					<Badge tone={verification.verified ? 'success' : 'danger'} dot>
						{verification.verified ? 'Verified' : 'Failed'}
					</Badge>
					{#if verification.invalidSignature !== null}
						<Badge tone={verification.invalidSignature ? 'danger' : 'success'}>
							Signature {verification.invalidSignature ? 'invalid' : 'valid'}
						</Badge>
					{/if}
					{#if verification.invalidSolution !== null}
						<Badge tone={verification.invalidSolution ? 'danger' : 'success'}>
							Solution {verification.invalidSolution ? 'invalid' : 'valid'}
						</Badge>
					{/if}
					{#if verification.expired}
						<Badge tone="warning">Expired</Badge>
					{/if}
					<span class="text-muted text-xs">Verification took {formatMs(verification.time)}</span>
				{:else}
					<Badge tone="accent" dot pulse>Verifying locally…</Badge>
				{/if}
			</div>
		{:else}
			<p class="text-muted text-xs">
				Challenge came from an external server; secrets unknown, local verification skipped.
			</p>
		{/if}

		{@render kvTable('Challenge parameters', parameterRows)}
		{@render kvTable('Solution', solutionRows)}

		<CodeBlock label="Payload (base64)" code={payload} />

		<details class="group">
			<summary class="text-muted hover:text-fg cursor-pointer text-xs font-medium">
				Decoded JSON
			</summary>
			<CodeBlock class="mt-2" label="JSON" code={JSON.stringify(decoded.value, null, 2)} />
		</details>
	</div>
{/if}
