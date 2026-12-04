<script lang="ts">
	import { apps } from '$lib/data/sites';
	
	interface Props {
		statuses: Record<number, boolean>,
		searchText?: string
	}

	const { statuses, searchText }: Props = $props();
	// let appList = $state(apps);
	const appList = $derived.by(() => {
		if(!searchText || searchText === "") return apps;
		const q = searchText?.trim().toLowerCase();
		return apps.filter(f => f.title.toLowerCase().includes(q))
	})


	function clickApp(url: string) {
		window.location.href = url;
	}
</script>

<div class="wrapper">
	{#each appList as app (app.id)}
		{@render appCard(app)}
	{/each}
</div>

{#snippet appCard(data: {
	id: number;
	styleVar: string;
	sn: string;
	title: string;
	desc: string;
	href: string;
})}
	<button class="card" style={data.styleVar} onclick={() => clickApp(data.href)}>
		<span class="bg-sn">{data.sn}</span>
		<div style="margin-bottom: 10px; display: flex; justify-content: space-between;">
			<div><span class="sn">{data.sn}</span></div>
			<span class="status">
				<div class={statuses[data.id] ? 'dot green' : 'dot red'} style="margin-top: 2px;"></div>
				{statuses[data.id] ? 'Online' : 'Offline'}
			</span>
		</div>
		<div style="margin-bottom: 15px;"><span class="title">{data.title}</span></div>
		<div><span class="desc">{data.desc}</span></div>
		<div style="flex: 1;"></div>
		<div style="display: flex; justify-content: space-between;">
			<div class="href">↗ {data.href.replace('http://', '')}</div>
			<div class="mock-button">
				Portal<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg
				>
			</div>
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
		padding: 1rem;
		border: 1px solid var(--color-border);
		background: var(--color-bg);
		padding: 1.4rem 1.4rem 1.2rem;
		border-radius: 22px;
		height: 250px;
		display: flex;
		position: relative;
		flex-direction: column;
		transition: all ease 0.2s;
		min-width: 300px;
	}
	.card:hover {
		transform: translateY(-5px);
		border-color: color-mix(in srgb, var(--color-base) 45%, transparent);
		box-shadow:
			0 2px 4px rgba(0, 0, 0, 0.04),
			0 24px 48px -20px color-mix(in srgb, var(--color-base) 60%, transparent);
	}
	.card .bg-sn {
		position: absolute;
		top: 0.2rem;
		right: 1rem;
		font-weight: bold;
		font-size: 6rem;
		line-height: 1;
		opacity: 0.1;
		color: var(--color-base);
		letter-spacing: -0.1em;
	}
	.card .sn {
		background: var(--color-base);
		font-family: var(--font-family-codish);
		padding: 5px 10px;
		border-radius: 8px;
		font-size: 0.8rem;
	}
	.card .status {
		display: flex;
		align-items: center;
		border-radius: 20px;
		background: var(--bg-main);
		padding: 5px 15px;
		opacity: 1;
		z-index: 2;
		gap: 5px;
		line-height: 1;
		color: var(--text-desc);
	}
	.card .title {
		font-size: 1.5rem;
		font-weight: bold;
		width: 60%;
		display: inline-block;
	}
	.card .desc {
		color: var(--text-desc);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		overflow: hidden;
	}
	.card .href {
		color: var(--color-hyper);
		font-family: var(--font-family-codish);
		font-size: 0.8rem;
		white-space: nowrap;
		width: 65%;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.card:hover .mock-button {
		background: var(--color-base);
		gap: 6px;
		color: var(--text-head);
	}
	.mock-button {
		color: var(--color-bg);
	}
</style>
