<script lang="ts">
	import Badge from '../components/ui/Badge.svelte';
	import Card from '../components/ui/Card.svelte';
	import CodeBlock from '../components/ui/CodeBlock.svelte';
	import Icon from '../components/ui/Icon.svelte';

	const sections = [
		{ id: 'flow', label: 'Flow' },
		{ id: 'data-format', label: 'Data format' },
		{ id: 'effort-modes', label: 'Effort modes' },
		{ id: 'algorithms', label: 'Algorithms' },
		{ id: 'verification', label: 'Verification' },
		{ id: 'benchmarks', label: 'Benchmarks' }
	];

	const steps = [
		{
			actor: 'Server',
			title: 'Issue challenge',
			text: 'Random 16-byte nonce and salt, chosen algorithm and cost. Parameters are signed with HMAC over canonical (key-sorted) JSON.',
			code: 'signature = HMAC(secret, canonicalJSON(parameters))'
		},
		{
			actor: 'Browser',
			title: 'Solve',
			text: 'Web Workers derive keys for counter 0, 1, 2… (interleaved across workers) until a derived key starts with keyPrefix.',
			code: 'key = KDF(nonce ‖ uint32BE(counter), salt)'
		},
		{
			actor: 'Browser',
			title: 'Submit',
			text: 'The challenge and solution are base64-encoded into the payload and sent with the form (field altcha, or a cookie).',
			code: 'payload = base64(JSON{ challenge, solution })'
		},
		{
			actor: 'Server',
			title: 'Verify',
			text: 'Check expiry and signature, then confirm the solution with the key signature (one HMAC) or by re-deriving one key.',
			code: 'verified = HMAC ok && key ok'
		}
	];

	const CHALLENGE_JSON = `{
  "parameters": {
    "algorithm": "PBKDF2/SHA-256",
    "cost": 5000,
    "keyLength": 32,
    "keyPrefix": "9c1f4e2a7b03d85f6e19a4c2b70d3e58",
    "keySignature": "e3b70c1d…",
    "nonce": "4f2a9c81d03e6b57a1c9e04f7d28b365",
    "salt": "b81e05c47a9d2f63e0c158a94d7b2e06"
  },
  "signature": "1a7d93fe…"
}`;

	const SOLUTION_JSON = `{
  "counter": 4127,
  "derivedKey": "9c1f4e2a7b03d85f6e19a4c2b70d3e58…",
  "time": 1342.6
}`;

	const PAYLOAD_JS = `btoa(JSON.stringify({\n\tchallenge: { parameters, signature },\n\tsolution\n}))`;

	const VERIFY_PSEUDO = `FUNCTION verifySolution(challenge, solution, hmacSignatureSecret, hmacKeySignatureSecret):
    expectedSignatureHex = Hmac(hmacSignatureSecret, CanonicalJSON(challenge.parameters))
    IF challenge.signature != expectedSignatureHex:
        RETURN INVALID_SIGNATURE

    IF challenge.parameters.expiresAt && challenge.parameters.expiresAt < currentTimestamp:
        RETURN EXPIRED

    IF challenge.parameters.keySignature:
        expectedKeySignatureHex = Hmac(hmacKeySignatureSecret, HexToBuffer(solution.derivedKey))
        IF challenge.parameters.keySignature == expectedKeySignatureHex:
            RETURN VALID
        ELSE
            RETURN INVALID_SOLUTION

    password = AppendUint32BE(challenge.parameters.nonce, solution.counter)

    verifiedKeyHex = deriveKey(
        challenge.parameters.algorithm,
        challenge.parameters.salt,
        challenge.parameters.cost,
        password,
    )

    IF verifiedKeyHex == solution.derivedKey:
        RETURN VALID
    RETURN INVALID_SOLUTION
`;

	const modes = [
		['Client effort', 'Exact', 'Statistical'],
		['Generation', '1 KDF + 2 HMAC', '1 HMAC'],
		['Verification', '2 HMAC', '1 KDF + 1 HMAC'],
		['Scalability', 'Good', 'Excellent']
	];

	const algorithms = [
		{
			name: 'PBKDF2/SHA-256',
			isDefault: true,
			type: 'CPU-bound',
			browser: 'Native Web Crypto',
			params: ['cost 5000', 'counter 5000–10000'],
			best: 'General use; fast on every device'
		},
		{
			name: 'SHA-256/384/512',
			type: 'CPU-bound',
			browser: 'Native Web Crypto',
			params: ['cost 1000', 'counter 1000–5000'],
			best: 'Constrained servers or runtimes without PBKDF2'
		},
		{
			name: 'Argon2id',
			type: 'Memory-hard',
			browser: 'WASM',
			params: ['cost 1–4', 'memoryCost 65536–131072 (KiB)', 'parallelism 1', 'counter 100–200'],
			best: 'Bot farms, GPU/ASIC attackers'
		},
		{
			name: 'Scrypt',
			type: 'Memory-hard',
			browser: 'WASM',
			params: [
				'cost 65536–131072 (power of 2)',
				'memoryCost 8',
				'parallelism 1',
				'counter 100–200'
			],
			best: 'Memory-hardness where Argon2id is unavailable'
		}
	];

	const benchmarks = [
		['PBKDF2/SHA-256 · cost 5000 · counter 5000', '~1,600 ms', '~650 ms', '~9,500 ms'],
		['SHA-256 · cost 1000 · counter 1000', '~750 ms', '~320 ms', '~11,000 ms'],
		['Argon2id · cost 2 · 64 MiB · counter 100', '~1,700 ms', '~1,400 ms', '~23,000 ms'],
		['Scrypt · N 65536 · r 8 · counter 100', '~1,700 ms', '~1,700 ms', '~18,000 ms']
	];

	function scrollTo(id: string) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}

	const th = 'bg-subtle px-4 py-2 text-left text-xs font-medium text-muted';
	const thNum = 'bg-subtle px-4 py-2 text-right text-xs font-medium text-muted';
	const td = 'border-t border-line px-4 py-2.5 align-top';
	const tdNum = 'border-t border-line px-4 py-2.5 align-top text-right font-mono tabular-nums';
</script>

<div class="mx-auto flex max-w-5xl flex-col gap-12">
	<section class="flex flex-col gap-5">
		<h1 class="text-3xl font-semibold tracking-tight">How ALTCHA works</h1>
		<p class="text-muted max-w-3xl">
			ALTCHA replaces visual puzzles with proof-of-work. The server issues a signed challenge, the
			browser spends a small, tunable amount of compute to solve it with standard key derivation
			functions, and the server verifies the result with one HMAC or a single KDF call. No tracking,
			no third parties.
		</p>
		<div class="flex flex-wrap items-center gap-2">
			<a class="ui-btn ui-btn-primary" href="#/widget"><Icon name="play" />Try the widget</a>
			<a class="ui-btn" href="#/pow"><Icon name="cpu" />Benchmark your device</a>
			<a
				class="ui-btn ui-btn-ghost"
				href="https://github.com/altcha-org/altcha/blob/v3/src/pow.ts"
				target="_blank"
				rel="noopener"
			>
				Source (pow.ts)<Icon name="external-link" />
			</a>
			<a
				class="ui-btn ui-btn-ghost"
				href="https://github.com/altcha-org/altcha-lib-cpp"
				target="_blank"
				rel="noopener"
			>
				C++ CLI<Icon name="external-link" />
			</a>
		</div>
		<nav aria-label="Sections" class="border-line flex flex-wrap items-center gap-1 border-t pt-4">
			{#each sections as s (s.id)}
				<button type="button" class="ui-btn ui-btn-ghost ui-btn-sm" onclick={() => scrollTo(s.id)}>
					{s.label}
				</button>
			{/each}
		</nav>
	</section>

	<section id="flow" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Flow</h2>
		<div class="grid gap-3 lg:grid-cols-4">
			{#each steps as step, i (step.title)}
				<div
					class="border-line bg-surface relative flex flex-col gap-2 rounded-xl border p-4 shadow-xs"
				>
					<div class="flex items-center gap-2">
						<span
							class="bg-accent text-accent-fg flex size-6 items-center justify-center rounded-full text-xs font-semibold"
						>
							{i + 1}
						</span>
						<Badge tone={step.actor === 'Server' ? 'neutral' : 'accent'}>{step.actor}</Badge>
					</div>
					<h3 class="text-sm font-semibold">{step.title}</h3>
					<p class="text-muted text-sm">{step.text}</p>
					<p class="text-muted mt-auto font-mono text-xs break-words">{step.code}</p>
					{#if i < steps.length - 1}
						<span
							class="border-line bg-surface text-muted absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border lg:flex"
						>
							<Icon name="chevron-right" class="size-3.5" />
						</span>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section id="data-format" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Data format</h2>
		<p class="text-muted text-sm">
			All values are hex strings unless noted. The counter is appended to the nonce as a 4-byte
			big-endian integer.
		</p>
		<div class="grid gap-4 lg:grid-cols-3">
			<CodeBlock label="Challenge (deterministic)" code={CHALLENGE_JSON} />
			<CodeBlock label="Solution" code={SOLUTION_JSON} />
			<CodeBlock label="Payload" code={PAYLOAD_JS} />
		</div>
		<dl class="grid grid-cols-1 gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
			<dt><code class="ui-code">expiresAt</code></dt>
			<dd class="text-muted">
				Optional Unix timestamp (seconds); expired challenges are rejected.
			</dd>
			<dt><code class="ui-code">data</code></dt>
			<dd class="text-muted">Optional key-value map, covered by the signature.</dd>
			<dt><code class="ui-code">memoryCost</code> / <code class="ui-code">parallelism</code></dt>
			<dd class="text-muted">Argon2id and Scrypt only.</dd>
			<dt><code class="ui-code">keySignature</code></dt>
			<dd class="text-muted">
				Deterministic mode only: HMAC of the full derived key, enabling verification without a KDF
				call.
			</dd>
		</dl>
	</section>

	<section id="effort-modes" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Effort modes</h2>
		<div class="grid gap-4 md:grid-cols-2">
			<Card title="Deterministic">
				{#snippet actions()}<Badge tone="success">Recommended</Badge>{/snippet}
				<p class="text-muted text-sm">
					The server derives the key for a random secret counter and publishes the first half as
					keyPrefix. The client must iterate up to exactly that counter. Predictable work,
					consistent UX. Rate-limit challenge generation: it costs one KDF call.
				</p>
			</Card>
			<Card title="Probabilistic">
				<p class="text-muted text-sm">
					The server only sets a short keyPrefix (e.g. 00). Expected work is fixed but each
					challenge varies by luck. Near-zero generation cost; verification costs one KDF call.
				</p>
			</Card>
		</div>
		<div class="border-line bg-surface overflow-x-auto rounded-xl border">
			<table class="w-full text-sm">
				<thead>
					<tr>
						<th class={th}></th><th class={th}>Deterministic</th><th class={th}>Probabilistic</th>
					</tr>
				</thead>
				<tbody>
					{#each modes as row (row[0])}
						<tr>
							<td class="{td} font-medium">{row[0]}</td>
							<td class={td}>{row[1]}</td>
							<td class={td}>{row[2]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section id="algorithms" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Algorithms</h2>
		<div class="border-line bg-surface overflow-x-auto rounded-xl border">
			<table class="w-full text-sm">
				<thead>
					<tr>
						<th class={th}>Algorithm</th>
						<th class={th}>Type</th>
						<th class={th}>In the browser</th>
						<th class={th}>Recommended parameters</th>
						<th class={th}>Best for</th>
					</tr>
				</thead>
				<tbody>
					{#each algorithms as a (a.name)}
						<tr>
							<td class="{td} font-semibold whitespace-nowrap">
								{a.name}
								{#if a.isDefault}<Badge tone="accent">Default</Badge>{/if}
							</td>
							<td class="{td} whitespace-nowrap">{a.type}</td>
							<td class="{td} whitespace-nowrap">{a.browser}</td>
							<td class={td}>
								<div class="flex flex-wrap gap-1">
									{#each a.params as p (p)}<code class="ui-code">{p}</code>{/each}
								</div>
							</td>
							<td class="{td} text-muted">{a.best}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<ul class="text-muted list-disc space-y-1 pl-5 text-sm">
			<li>PBKDF2/SHA-384 and SHA-512 run significantly slower in browsers; prefer SHA-256.</li>
			<li>
				Memory-hard KDFs make the server pay the same memory cost when it runs a KDF (generation in
				deterministic mode, verification in probabilistic mode).
			</li>
			<li>
				Each worker allocates memoryCost, so clients need memoryCost × workers of RAM; the widget
				can retry with fewer workers on out-of-memory (retryOnOutOfMemoryError).
			</li>
		</ul>
	</section>

	<section id="verification" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Verification</h2>
		<ol class="list-decimal space-y-1 pl-5 text-sm">
			<li>Expiry: reject if expiresAt is in the past.</li>
			<li>
				Signature: recompute HMAC over canonical JSON of the parameters; compare in constant time.
			</li>
			<li>Solution format: derivedKey must be lowercase hex and counter a valid uint32.</li>
			<li>
				Solution: with keySignature, compare HMAC(derivedKey); otherwise re-derive the key for
				counter and require it to match and start with keyPrefix.
			</li>
		</ol>
		<div class="border-warning/30 bg-warning/8 rounded-lg border p-3 text-sm">
			Replay protection is up to the server: remember accepted challenge signatures until they
			expire and reject repeats.
		</div>
		<CodeBlock label="verifySolution (pseudo-code)" code={VERIFY_PSEUDO} />
	</section>

	<section id="benchmarks" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-xl font-semibold tracking-tight">Benchmarks</h2>
		<p class="text-muted text-sm">
			Deterministic mode, 8 workers (4 on Android). Times are approximate.
		</p>
		<div class="border-line bg-surface overflow-x-auto rounded-xl border">
			<table class="w-full text-sm">
				<thead>
					<tr>
						<th class={th}>Algorithm &amp; parameters</th>
						<th class={thNum}>MacBook Pro M3 · Chrome</th>
						<th class={thNum}>MacBook Pro M3 · C++</th>
						<th class={thNum}>Galaxy A14 · Chrome</th>
					</tr>
				</thead>
				<tbody>
					{#each benchmarks as row (row[0])}
						<tr>
							<td class={td}>{row[0]}</td>
							<td class={tdNum}>{row[1]}</td>
							<td class={tdNum}>{row[2]}</td>
							<td class={tdNum}>{row[3]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div>
			<a class="ui-btn" href="#/pow"><Icon name="cpu" />Run the suite on this device</a>
		</div>
	</section>
</div>
