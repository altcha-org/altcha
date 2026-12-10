<script lang="ts">
	import type { Option } from '../types';

	interface Props {
		disabled?: boolean;
		onChange?: (value: Record<string, any>) => void;
		options: Record<string, Option>;
		title?: string;
		value: Record<string, any>;
	}

	let { disabled, onChange, options, title, value = $bindable() }: Props = $props();

	const optionsEntries = $derived(Object.entries(options));

	function onOptionChange(option: Option) {
		option.onChange?.(value);
		onChange?.(value);
	}
</script>

<div class="flex flex-col gap-3">
	{#if title}
		<h3 class="text-muted text-xs font-semibold tracking-wide uppercase">{title}</h3>
	{/if}

	<div class="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
		{#each optionsEntries as [key, option] (key)}
			{@const optionDisabled = !!disabled || !!option.isDisabled?.(value)}
			<div
				class="flex flex-col gap-1.5 {option.fullWidth ? 'sm:col-span-2' : ''}"
				class:opacity-50={optionDisabled}
			>
				{#if option.type === 'boolean'}
					<label
						class="border-line flex h-9 items-center justify-between gap-3 rounded-lg border px-3"
						class:cursor-pointer={!optionDisabled}
					>
						<span class="truncate font-mono text-xs">{option.label || key}</span>
						<input
							type="checkbox"
							role="switch"
							class="ui-switch"
							bind:checked={value[key]}
							disabled={optionDisabled}
							onchange={() => onOptionChange(option)}
						/>
					</label>
				{:else}
					<label class="flex flex-col gap-1.5">
						<span class="font-mono text-xs">{option.label || key}</span>
						{#if option.type === 'number'}
							<input
								type="number"
								class="ui-input"
								bind:value={value[key]}
								disabled={optionDisabled}
								placeholder={option.placeholder}
								onchange={() => onOptionChange(option)}
							/>
						{:else if option.type === 'string' && option.options}
							<select
								class="ui-select"
								bind:value={value[key]}
								disabled={optionDisabled}
								onchange={() => onOptionChange(option)}
							>
								{#each option.options as opt (opt)}
									<option value={opt}>{opt}</option>
								{/each}
							</select>
						{:else if option.type === 'string'}
							<input
								type="text"
								class="ui-input"
								bind:value={value[key]}
								disabled={optionDisabled}
								placeholder={option.placeholder}
								onchange={() => onOptionChange(option)}
							/>
						{/if}
					</label>
				{/if}
				{#if option.description}
					<p class="text-muted text-xs">{option.description}</p>
				{/if}
			</div>
		{/each}
	</div>
</div>
