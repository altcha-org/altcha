<script lang="ts">
	import { ObfuscationPlugin } from '../../plugins/obfuscation.plugin';
	import Card from '../components/ui/Card.svelte';
	import CodeBlock from '../components/ui/CodeBlock.svelte';
	import { log } from '../helpers';

	let data = $state('mailto:hello@example.com');
	let obfuscated = $state('');
	let runToken = 0;

	$effect(() => {
		const token = ++runToken;
		ObfuscationPlugin.obfuscate(data).then((result) => {
			if (token !== runToken) {
				return;
			}
			obfuscated = result;
			log('obfuscated data', result);
		});
	});
</script>

<div class="flex flex-col gap-6">
	<div>
		<h1 class="text-2xl font-semibold tracking-tight">Plugins</h1>
		<p class="text-muted mt-1">Official widget plugins, running live.</p>
	</div>

	<Card
		title="Obfuscation"
		description="Encrypts data (e.g. a mailto: link) with AES-GCM using a key derived by proof-of-work. The browser recovers it only after solving the challenge, so scrapers that skip the PoW never see the plaintext."
	>
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
			<div class="flex flex-col gap-2">
				<div
					class="ui-stage [&_a]:text-accent flex min-h-48 items-center justify-center rounded-lg p-6 [&_a]:underline"
				>
					{#key obfuscated}
						<!-- The stage centers its content, so the widget needs the width it gets in normal flow -->
						<altcha-widget
							class="flex w-full max-w-(--altcha-max-width) flex-col items-center gap-3 [&>.altcha]:w-full"
							data-obfuscated={obfuscated}
						>
							<button type="button" class="ui-btn ui-btn-sm">Click to reveal</button>
						</altcha-widget>
					{/key}
				</div>
				<p class="text-muted text-xs">
					Options from the Widget page (display, theme, language…) apply here too.
				</p>
			</div>

			<div class="flex min-w-0 flex-col gap-4">
				<label class="flex flex-col gap-1.5">
					<span class="text-sm font-medium">Data</span>
					<input type="text" class="ui-input" bind:value={data} />
				</label>
				<CodeBlock label="Obfuscated value" code={obfuscated} />
				<CodeBlock
					label="JavaScript"
					code={"import 'altcha/plugins/obfuscation';\nimport 'altcha';"}
				/>
				<CodeBlock
					label="HTML"
					code={`<altcha-widget data-obfuscated="${obfuscated}"></altcha-widget>`}
				/>
			</div>
		</div>
	</Card>
</div>
