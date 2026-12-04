<script lang="ts">
	import type { JsonFormat } from '$lib/types';
    // TODO: use cal-heatmap to draw this chart. it has a svelte librariy
    // https://svelte.dev/playground/aa417cca2aff48ba804f1e7c32086271?version=5.45.3
	interface Props {
		logs: JsonFormat[];
	}
	const { logs }: Props = $props();
</script>

<div>{JSON.stringify(logs)}</div>

<style></style>
