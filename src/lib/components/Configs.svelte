<script lang="ts">
	import { configs } from '$lib/data/config';
	import SectionHead from './SectionHead.svelte';

	interface Conf {
		id: number;
		title: string;
		href: string;
		icon: string;
		styleVar: string;
	}
</script>

<SectionHead title="config" displayNum={configs.length} />

<div class="wrapper">
	{#each configs as config (config.id)}
		{@render confCard(config)}
	{/each}
</div>

{#snippet confCard(c: Conf)}
	<button class="card" style={c.styleVar}>
		<img src={c.icon} alt="" />
		<div style="flex: 1; overflow: hidden;">
			<div class="title">{c.title}</div>
			<div class="desc"><span>{c.href}</span></div>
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
		align-items: center;
		transition: all ease 0.2s;
	}
	.card img {
		border-radius: 10px;
		border: rgba(255, 255, 255, 0.1) solid 1px;
		padding: 12px;
		width: 50px;
		height: 50px;
		background: color-mix(in srgb, var(--bg-main) 60%, #000);
	}
	.card:hover {
		transform: translateY(-5px);
		border-color: var(--border-color-hover);
		box-shadow: 0 20px 40px -24px color-mix(in srgb, var(--color-hover, #5c5868) 60%, transparent);
	}
	.title {
		font-size: 1.0rem;
		font-weight: 700;
	}
	.desc {
		font-size: 0.8rem;
		color: var(--text-desc);
		font-family: var(--font-family-codish);
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
	}
	.desc span {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		display: block;
	}
	.card:hover .mock-button {
		background: var(--color-hover, #5c5868);
		color: var(--text-head);
		gap: 6px;
	}
</style>
