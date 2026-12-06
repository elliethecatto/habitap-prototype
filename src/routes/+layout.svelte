<script>
	import favicon from '#lib/assets/nature_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
