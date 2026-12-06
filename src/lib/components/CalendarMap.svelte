<script lang="ts">
	import { formatDate } from '$lib/utils';
	import type { Snippet } from 'svelte';
	import Tooltip from './Tooltip.svelte';

	export type DayMeta = {
		status: 'neutral' | 'success' | 'warning' | 'error' | '';
		tooltip: { snippet: Snippet<[any]>; data: unknown } | string; // eslint-disable-line @typescript-eslint/no-explicit-any
	};
	export type DateKey = `${number}-${number}-${number}`;
	export type CalendarData = Record<DateKey, DayMeta>;
	interface Props {
		days?: CalendarData;
	}

	const { days }: Props = $props();
	const NUM_CELLS = 366; // leap year has 366 days.
	const NUM_ROWS = 7;
	const YEAR = new Date().getFullYear();
	const OFFSET = new Date(YEAR, 0, 1).getDay();

	// I know the day and i know the grid x,y. Now i need to convert that to a date
	function getDate(row: number, col: number) {
		const dayIndex = 1 - OFFSET + row + col * 7;
		return formatDate(new Date(YEAR, 0, dayIndex));
	}

	// This function takes the input of the date + class and convert it to which cell is which date
	function setRowData(numCells: number, rowNum: number) {
		const columns = Array.from(
			{
				length: numCells
			},
			(_, i) => {
				const cellDate = getDate(rowNum, i);
				if (!days)
					return {
						date: cellDate,
						class: ''
					};
				let cls, tt;
				
				if (new Date(cellDate).getTime() > new Date().getTime()) {
					cls = '';
					tt = '';
				} else if (!days[cellDate as DateKey]?.status) {
					// Date not found in input data
					cls = 'neutral';
					tt = "Didn't Run";
				} else {
					cls = days[cellDate as DateKey].status;
					tt = days[cellDate as DateKey].tooltip;
				}
				return {
					date: cellDate,
					class: cls,
					tooltip: tt
				};
			}
		);
		return columns;
	}

	const numCols = Math.ceil(NUM_CELLS / NUM_ROWS);
	const rows = $derived(
		Array.from(
			{
				length: NUM_ROWS
			},
			(_, i) => {
				return setRowData(numCols, i);
			}
		)
	);

	// Labels
	const months = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec'
	];
</script>

<div style="display: flex; gap: 5px; overflow: auto;">
	<div style="display:flex; flex-direction: column; flex: 1;">
		<!-- Month Header -->
		<div class="months-label">
			{#each months as month (month)}
				<span>{month}</span>
			{/each}
		</div>
		<!-- Day Cells -->
		<div class="wrapper">
			{#each rows as row, index (index)}
				<div class="row">
					{#each row as column (column.date)}
						<span class={'cell ' + (column.class ?? '')}>
							{#if typeof column.tooltip === 'string' && column.tooltip !== ""}
								<Tooltip tooltipText={column.tooltip} />
							{:else if column.tooltip}
								<Tooltip>
									{@render column.tooltip.snippet(column.tooltip.data)}
								</Tooltip>
							{/if}
						</span>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.wrapper {
		display: flex;
		flex-direction: column;
		gap: 5px;
		height: 100%;
	}

	.months-label {
		color: var(--text-hint);
		font-size: 0.8rem;
		display: flex;
		margin-bottom: 0px;
	}

	.months-label span {
		flex: 1;
		text-align: center;
	}

	.row {
		display: flex;
		gap: 5px;
	}

	.row:first-child {
		margin-top: 5px;
	}

	.row:last-child {
		margin-bottom: 5px;
	}

	.cell {
		--cell-border: 1px;
		border-radius: 3px;
		border: var(--cell-border) solid var(--border-color);
		min-width: 11px;
		aspect-ratio: 1/1;
		flex: 1;
		display: inline-block;
		transition: all 0.1s ease;
	}

	.cell.neutral {
		background: var(--bg-main);
		border: var(--cell-border) solid var(--border-color);
	}

	.cell.success {
		background: var(--success);
		border: solid var(--cell-border) var(--success);
	}

	.cell.warning {
		background: var(--warning);
		border: solid var(--cell-border) var(--warning);
	}

	.cell.error {
		background: var(--error);
		border: solid var(--cell-border) var(--error);
	}

	.cell.success:hover,
	.cell.error:hover,
	.cell.warning:hover {
		cursor: pointer;
		border-color: var(--text-head);
		border-width: var(--cell-border);
	}

	.cell.neutral:hover {
		cursor: pointer;
		border-color: var(--text-desc);
		border-style: solid;
	}
</style>
