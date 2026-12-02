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
	<div class="card">
		<img src={c.icon} alt="" />
		{c.title}
	</div>
{/snippet}

<style>
	.wrapper {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
		gap: 30px;
	}
	.card {
		border-radius: 10px;
		border: rgba(255,255,255, 0.2) solid 1px;
		padding: 15px;
		background: white;
	}
	.card img {
		border-radius: 10px;
		border: rgba(255,255,255, 0.2) solid 1px;
		padding: 12px;
		width: 50px;
		height: 50px;
		background: black;
	}
</style>
