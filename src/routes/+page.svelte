<script lang="ts">
	import { useClock } from '$lib/components/clock.svelte';
	import { apps } from '$lib/data/sites';
	import Banner from '$lib/components/Banner.svelte';
	import favicon from '$lib/assets/homebase-icon.svg';
	import AppCard from '$lib/components/AppCard.svelte';
	import Configs from '$lib/components/Configs.svelte';
	import CalendarMap, { type CalendarData, type DateKey } from '$lib/components/CalendarMap.svelte';
	import { onMount } from 'svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import { type JsonFormat } from '$lib/types';
	import { formatDate } from '$lib/utils';

	let statuses = $state<Record<number, boolean>>({});
	let backupLogs = $state.raw<CalendarData>({});
	let searchText = $state('');
	let y = $state(0); // used to check if scrolled

	const now = useClock();
	const fmt = new Intl.DateTimeFormat('en-US', {
		weekday: 'short',
		hour: '2-digit',
		minute: '2-digit'
	});
	const timelabel = $derived(fmt.format(now));
	const numOffline = $derived(Object.values(statuses).filter((up) => !up).length);
	const numOnline = $derived(apps.length - numOffline);

	function getStatus(arr: JsonFormat[]) {
		return arr.filter((f) => f.status === 'fail').length === arr.length
			? 'error'
			: arr.filter((f) => f.status === 'fail').length > 0
				? 'warning'
				: 'success';
	}

	function padDays(logs: CalendarData): CalendarData {
		const output = { ...logs };
		const firstDay = new Date(new Date().getFullYear(), 0, 1); // First day of the year
		const offset = 1 - firstDay.getDay();
		const year = new Date().getFullYear();
		const firstDate = new Date(year, 0, offset); // first date to show on calendar

		for (
			let dt = firstDate;
			dt <= new Date();
			dt = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 1)
		) {
			// do this only if the key doesnt exist.
			output[formatDate(dt) as DateKey] ??= {
				status: 'neutral',
				tooltip: { snippet: tooltipContent, data: { arr: [], dt: formatDate(dt) } }
			};
		}

		return output;
	}

	async function load() {
		const res = await fetch('/api/status');
		for (const r of await res.json()) statuses[r.id] = r.up;

		// Get Backup Logs
		const logRes = await fetch('/api/logs');
		if (logRes.ok) {
			// Process Server Data to CalendarMap
			const data: Record<DateKey, JsonFormat[]> = await logRes.json();
			const tmp: CalendarData = Object.fromEntries(
				Object.entries(data).map(([dt, arr]) => [
					dt,
					{
						status: getStatus(arr),
						tooltip: { snippet: tooltipContent, data: { arr, dt } }
					}
				])
			);
			backupLogs = padDays(tmp);
		}
	}

	onMount(load);
</script>

<div
	style="display: flex; flex-direction: column; min-height: 0; overflow-y: scroll; overflow-x: hidden; height: 100vh;"
	onscroll={(e) => (y = e.currentTarget.scrollTop)}
>
	<!-- NAV BAR -->
	{@render navbar()}

	<div class="container page">
		<!-- BANNER  -->
		<Banner
			{timelabel}
			totalOnline={apps.length}
			online={numOnline}
			offline={numOffline}
			cats={0}
		/>

		<!-- SEARCH BAR -->
		{@render searchbar()}

		<!-- APPS -->
		<AppCard {statuses} {searchText} />

		<!-- Extra Padding between rows -->
		<div></div>

		<!-- Backup Log status -->
		<SectionHead title="Backups" displayNum={apps.length} />
		<CalendarMap days={backupLogs} />

		<!-- CONFIG -->
		<Configs />

		<!-- FOOTER -->
		<div class="line"></div>
		<div style="font-size: .8rem; color: var(--text-head); font-weight: bold;">
			Homebase <span style="font-weight: 400; color: var(--text-hint);"> - homelab dashboard</span>
		</div>
	</div>
</div>

{#snippet navbar()}
	<div class="nav-wrapper" class:scrolled={y > 4}>
		<div class="nav page">
			<button class="home-btn">
				<img src={favicon} alt="" /> <span>Homebase</span>
			</button>

			<div style="display: flex; gap: 10px; align-items: center;">
				<div class="timer">{timelabel}</div>
				<button class="toggle-icon" aria-label="Toggle color theme">
					<svg
						class="moon"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg
					>
				</button>
			</div>
		</div>
	</div>
{/snippet}

{#snippet searchbar()}
	<SectionHead title="apps" displayNum={apps.length}>
		<div class="search">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg
			>
			<input
				type="text"
				placeholder="Find an app..."
				class="search-input"
				bind:value={searchText}
			/>
		</div>
	</SectionHead>
{/snippet}

{#snippet tooltipContent({ arr, dt }: { arr: JsonFormat[]; dt: string })}
	<div>
		<div class="tt-title">
			{new Date(dt).toLocaleDateString('en-US', {
				day: 'numeric',
				month: 'short',
				year: 'numeric',
				weekday: 'short'
			})}
		</div>
		<div class="tt-content">
			<span
				class="tt-point"
				style="--bg-color: var(--{arr.length === 0
					? 'neutral'
					: arr.filter((f) => f.status === 'fail').length === arr.length
						? 'error'
						: arr.filter((f) => f.status === 'fail').length > 0
							? 'warning'
							: 'success'});"
			></span>
			{#if arr.length === 0}
				Didn't run
			{:else}
				<div>
					{arr.filter((f) => f.status === 'fail').length === arr.length
						? 'All failed'
						: arr.filter((f) => f.status === 'fail').length > 0
							? 'Some failed'
							: 'All succeeded'}
				</div>
				·
				<div>
					{arr.filter((f) => f.status === 'fail').length === arr.length
						? `0/${arr.length} ok`
						: arr.filter((f) => f.status === 'fail').length > 0
							? `${arr.filter((f) => f.status === 'fail').length}/${arr.length} ok`
							: `${arr.length}/${arr.length} ok`}
				</div>
				·
				<div>
					{(arr.reduce((sum, d) => sum + d.duration_s, 0) / 60).toFixed(2)} min
				</div>
			{/if}
		</div>
	</div>
{/snippet}

<style>
	.page {
		width: 100%;
		max-width: 1250px;
		margin: 0 auto;
		padding-left: 20px;
		padding-right: 20px;
	}
	.container {
		display: flex;
		flex-direction: column;
		gap: 20px;
		flex: 1;
		padding-bottom: 20px;
	}
	.nav-wrapper {
		position: sticky;
		top: 0;
		padding: 15px 0;
		transition: all 0.4s ease;
		border-bottom: 1px solid transparent;
		z-index: 99;
	}
	.nav-wrapper.scrolled {
		background: rgba(0, 0, 0, 0.3);
		backdrop-filter: blur(16px) saturate(1.4);
		border-bottom-color: var(--border-color-hover);
	}
	.nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.home-btn {
		display: flex;
		align-items: center;
		gap: 10px;
		font-weight: bold;
		font-size: 1.1rem;
	}
	.timer {
		border: 1px solid var(--border-color);
		color: var(--text-desc);
		padding: 10px 15px;
		font-size: 0.9rem;
		border-radius: 30px;
		line-height: 1;
		background: var(--bg-main);
		font-family: var(--font-family-codish);
	}
	.toggle-icon {
		color: white;
		width: 35px;
		height: 35px;
		border: 1px solid var(--border-color);
		padding: 8px;
		border-radius: 50%;
		background: var(--bg-main);
	}
	.toggle-icon:hover {
		border-color: var(--border-color-hover);
	}
	.search {
		position: relative;
		flex: 1 1 260px;
	}
	@media (min-width: 470px) {
		.search {
			max-width: 300px;
		}
	}
	.search svg {
		position: absolute;
		width: 16px;
		height: 16px;
		color: var(--text-hint);
		top: 50%;
		left: 0.9rem;
		transform: translateY(-50%);
	}
	.search-input {
		width: 100%;
		border: none;
		background: var(--bg-main);
		padding: 0.6rem 2.6rem 0.6rem 2.5rem;
		font: inherit;
		font-size: 0.9rem;
		border-radius: 999px;
		border: 1px solid var(--border-color);
		color: var(--text-head);
		transition: all 0.1s ease;
	}
	.search-input:focus {
		border-color: var(--text-hint);
	}
	.tt-title {
		color: var(--text-head);
		font-weight: bold;
		font-size: 1rem;
		margin-bottom: 5px;
	}
	.tt-content {
		color: var(--text-desc);
		font-size: round(0.9rem, 2px);
		display: flex;
		gap: 5px;
		align-items: center;
	}
	.tt-point::after {
		content: '';
		display: block;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background-color: var(--bg-color);
	}
</style>
