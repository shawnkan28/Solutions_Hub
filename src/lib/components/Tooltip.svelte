<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		tooltipText?: string;
		tooltipHeight?: number;
		children?: Snippet;
	}
	// x is the center of the element,
	// y is the top or bottom depending on how close its to the top or bottom.
	// 	- y will take top if its too close to the bottom and
	// 	- take bottom if its too close to the top.
	type Type = { text?: string; x: number; y: number; closeToBottom: boolean };

	const { tooltipText, tooltipHeight = 40, children }: Props = $props();
	let tip = $state<Type | null>(null);

	const showTip = (e: MouseEvent, text?: string) => {
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		// check if amount of space
		const closeToBottom = window.innerHeight - r.bottom < tooltipHeight;
		tip = {
			text,
			x: r.left + r.width / 2,
			y: closeToBottom ? r.top : r.bottom,
			closeToBottom
		};
	};
</script>

<span
	class="wrapper"
	role="presentation"
	onmouseenter={(e) => showTip(e, tooltipText)}
	onmouseleave={() => {
		tip = null;
	}}
></span>

{#if tip}
	<div class="tooltip">
		{#if children}
			{@render children()}
		{:else}
			{tip.text}
		{/if}
	</div>
{/if}

<style>
	.wrapper {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
	}
	.tooltip {
		position: absolute;
	}
</style>
