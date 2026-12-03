<script lang="ts">
	import { configs } from '$lib/data/config';
	import SectionHead from './SectionHead.svelte';

	interface Conf {
		id: number;
		title: string;
		href: string;
		icon: string;
	}
</script>

<SectionHead title="config" displayNum={configs.length} />

<div class="wrapper">
	{#each configs as config (config.id)}
		{@render confCard(config)}
	{/each}
</div>

{#snippet confCard(c: Conf)}
	<button class="card">
		<img src={c.icon} alt="" />
		<div>
			<div class="title">{c.title}</div>
			<div class="desc">{c.href}</div>
		</div>
		<div class="mock-button">
			Portal <svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg
			>
		</div>
	</button>
{/snippet}

<style>
	.wrapper {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
		gap: 30px;
	}
	.card {
		display: flex;
		gap: 15px;
		color: var(--text-head);
		border-radius: 10px;
		border: var(--border-color) solid 1px;
		padding: 15px;
		background: var(--bg-main);
	}
	.card img {
		border-radius: 10px;
		border: rgba(255, 255, 255, 0.2) solid 1px;
		padding: 12px;
		width: 50px;
		height: 50px;
		background: black;
	}
</style>
