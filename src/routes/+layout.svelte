<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import Snowfall from '../components/Snowfall.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Snowfall />
{@render children()}