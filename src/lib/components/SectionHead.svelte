<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		displayNum: number;
		title: string;
		children?: Snippet;
	}

	const { displayNum, title, children }: Props = $props();
</script>

<div class="section">
	<span style="font-family: var(--font-family-codish); text-transform: uppercase;">
		{title}
		<span style="letter-spacing: 0; color: var(--text-faint);"
			>{String(displayNum).padStart(2, '0')}</span
		>
	</span>
	<div class="line"></div>
	{@render children?.()}
</div>

<style>
	.section {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 20px;
		align-items: center;
		font-size: 0.9rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		color: var(--text-accent);
	}
</style>
