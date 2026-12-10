<script lang="ts">
	import type { Strings } from '../types/';

	interface Props {
		/** Render as a link to the website; otherwise a decorative icon (e.g. next to the footer link) */
		link?: boolean;
		strings: Strings;
	}

	let { link = false, strings }: Props = $props();

	const website = 'https://altcha.org';
</script>

{#snippet icon()}
	<svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path
			d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z"
			fill="currentColor"
		/>
		<path
			d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z"
			fill="currentColor"
		/>
		<path
			d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z"
			fill="currentColor"
		/>
	</svg>
{/snippet}

<div>
	{#if link}
		<a
			href={website}
			target="_blank"
			rel="noopener"
			class="altcha-logo"
			aria-label={strings.ariaLinkLabel}
		>
			{@render icon()}
		</a>
	{:else}
		<span class="altcha-logo" aria-hidden="true">
			{@render icon()}
		</span>
	{/if}
</div>
