<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		tooltipText?: string;
		tooltipDimensions?: Partial<{ width: number; height: number }>;
		offset?: Partial<{ x: number; y: number }>;
		children?: Snippet;
	}
	// x is the center of the element,
	// y is the top or bottom depending on how close its to the top or bottom.
	// 	- y will take top if its too close to the bottom and
	// 	- take bottom if its too close to the top.
	type Type = {
		text?: string;
		x: number;
		y: number;
		closeToBottom: boolean;
		closeToRight: boolean;
	};

	const {
		tooltipText,
		tooltipDimensions: dimsProp,
		offset: offsetProp,
		children
	}: Props = $props();
	let tip = $state<Type | null>(null);
	const offset = $derived({ x: 3, y: 6, ...offsetProp });
	const tooltipDimensions = $derived({ width: 140, height: 40, ...dimsProp });

	const showTip = (e: MouseEvent, text?: string) => {
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		// check if amount of space
		const closeToBottom = window.innerHeight - r.bottom < tooltipDimensions.height;
		const closeToRight = window.innerWidth - r.right < tooltipDimensions.width;
		tip = {
			text,
			x: r.left + r.width / 2,
			y: closeToBottom ? r.top : r.bottom,
			closeToBottom,
			closeToRight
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
	<!-- The tooltip will start 12 + 12 away from the item in question  -->
	<div
		class="tooltip {tip.closeToBottom ? 'above' : ''} {tip.closeToRight ? 'left' : ''}"
		style:left="{tip.x + offset.x}px"
		style:top="{tip.y + offset.y}px"
		style="--offset-y: {offset.y}px; --offset-x: {offset.x}px;"
	>
		<div class="tooltip-content">
			{#if children}
				{@render children()}
			{:else}
				{tip.text}
			{/if}
		</div>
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
		min-width: 40px;
		min-height: 20px;
		background: black;
		z-index: 5;
		position: fixed;
		pointer-events: none;
		/* transform: translate(50%, 6px); */
		white-space: nowrap;
		border-radius: 15px;
		border: solid 1px var(--border-color-hover);
		background: var(--bg-root);
		overflow: hidden;
	}
	.tooltip-content {
		padding: 10px 15px;
		background: var(--bg-main);
	}
	.tooltip.above {
		transform: translateY(calc(-100% - var(--offset-y) * 2));
	}
	.tooltip.left {
		transform: translateX(calc(-100% - var(--offset-x) * 2));
	}
</style>
