<!-- svelte-ignore custom_element_props_identifier -->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { onMount, tick, type Snippet } from 'svelte';

	interface Props extends HTMLAttributes<any> {
		anchor: HTMLElement;
		backdrop?: boolean;
		children?: Snippet;
		/** Accessible name of the close button (overlay and bottom sheet) */
		closeLabel?: string;
		display?: 'overlay' | 'bottomsheet' | 'standard';
		onClickOutside?: () => void;
		onClickOutsideDelay?: number;
		onClose?: () => void;
		placement: 'auto' | 'bottom' | 'top';
		updateUISignal?: number | null;
		variant?: 'error' | 'neutral';
	}

	let {
		anchor,
		children,
		closeLabel,
		display = 'standard',
		backdrop = false,
		onClickOutside,
		onClickOutsideDelay = 600,
		onClose,
		placement = 'auto',
		updateUISignal,
		variant = 'neutral',
		...rest
	}: Props = $props();
	let el = $state<HTMLElement>();
	let elBackdrop = $state<HTMLElement>();
	let top = $state(false);
	let mountedAt = $state(0);
	/** Focus was last inside the popover; survives the popover DOM being removed before teardown */
	let focusInside = false;

	/** Overlay and bottom sheet block the page: `aria-modal`, focus trap */
	const modal = $derived(display !== 'standard');

	$effect(() => {
		if (placement !== 'auto') {
			top = placement === 'top';
		}
	});

	$effect(() => {
		if (updateUISignal) {
			reposition();
		}
	});

	onMount(() => {
		const moveToBody = display === 'bottomsheet' || display === 'overlay';
		// Element to refocus when the popover closes with focus inside it
		const elPrevFocus = document.activeElement;
		if (moveToBody) {
			elBackdrop && document.body.append(elBackdrop);
			el && document.body.append(el);
		}
		reposition();
		tick().then(() => {
			mountedAt = Date.now();
		});
		return () => {
			// The standard popover's DOM is already gone here, which leaves focus on the body
			const elActive = document.activeElement;
			if (
				focusInside &&
				(!elActive || elActive === document.body || el?.contains(elActive)) &&
				elPrevFocus instanceof HTMLElement &&
				elPrevFocus.isConnected &&
				!el?.contains(elPrevFocus)
			) {
				elPrevFocus.focus();
			}
			if (moveToBody) {
				elBackdrop && document.body.removeChild(elBackdrop);
				el && document.body.removeChild(el);
			}
		};
	});

	/**
	 * Returns the elements reachable with Tab inside the popover, in DOM order
	 */
	function getTabbable(container: HTMLElement) {
		return [
			...container.querySelectorAll<HTMLElement>(
				'a[href], button, input, select, textarea, [tabindex]'
			)
		].filter(
			(item) => item.tabIndex >= 0 && !item.matches(':disabled') && item.getClientRects().length > 0
		);
	}

	function onCloseClick() {
		onClose?.();
	}

	function onWindowClick(ev: MouseEvent) {
		const target = ev.target as HTMLElement;
		if (
			!el?.contains(target) &&
			(!onClickOutsideDelay || mountedAt + onClickOutsideDelay < Date.now())
		) {
			onClickOutside?.();
		}
	}

	function onWindowFocusIn(ev: FocusEvent) {
		focusInside = !!el?.contains(ev.target as Node);
	}

	/** A press outside moves focus away even when it lands on nothing focusable */
	function onWindowPointerDown(ev: PointerEvent) {
		if (!el?.contains(ev.target as Node)) {
			focusInside = false;
		}
	}

	/**
	 * Escape closes the popover (anywhere when modal, otherwise from inside it).
	 * Tab and Shift+Tab cycle inside a modal popover.
	 */
	function onWindowKeyDown(ev: KeyboardEvent) {
		if (!el || ev.defaultPrevented) {
			return;
		}
		const focusInside = el.contains(document.activeElement);
		if (ev.key === 'Escape' && onClose && (modal || focusInside)) {
			ev.preventDefault();
			onClose();
		} else if (ev.key === 'Tab' && modal) {
			const items = getTabbable(el);
			if (!items.length) {
				return;
			}
			const index = focusInside ? items.indexOf(document.activeElement as HTMLElement) : -1;
			if (index === -1 || (ev.shiftKey ? index === 0 : index === items.length - 1)) {
				ev.preventDefault();
				items[ev.shiftKey ? items.length - 1 : 0].focus();
			}
		}
	}

	function onWindowResize() {
		reposition();
	}

	function onWindowScroll() {
		reposition();
	}

	function reposition() {
		if (anchor && placement === 'auto' && el) {
			const boundary = anchor.getBoundingClientRect();
			const bottomGap = document.documentElement.clientHeight - (boundary.top + boundary.height);
			const newTop = bottomGap < el.clientHeight;
			if (top !== newTop) {
				top = newTop;
			}
		}
	}
</script>

<svelte:window
	onclickcapture={onWindowClick}
	onfocusincapture={onWindowFocusIn}
	onpointerdowncapture={onWindowPointerDown}
	onkeydown={onWindowKeyDown}
	onresize={onWindowResize}
	onscroll={onWindowScroll}
/>

{#if backdrop}
	<div bind:this={elBackdrop} class="altcha-popover-backdrop" data-backdrop></div>
{/if}

<div
	bind:this={el}
	{...rest}
	class="altcha-popover {rest.class || ''}"
	aria-modal={modal ? 'true' : undefined}
	data-popover
	data-variant={variant}
	data-top={top}
	data-display={display}
>
	{#if display === 'standard'}
		<div class="altcha-popover-arrow"></div>
	{/if}

	{#if display !== 'standard'}
		<button
			type="button"
			class="altcha-popover-close"
			aria-label={closeLabel}
			onclick={onCloseClick}
		>
			&times;
		</button>
	{/if}

	<div class="altcha-popover-content">
		{@render children?.()}
	</div>
</div>
