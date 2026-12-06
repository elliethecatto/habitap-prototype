<script>
	let { health = 35 } = $props();

	let smogOpacity = $derived(Math.max(0, Math.min(0.85, 1 - health / 100)));
	let cleanOpacity = $derived(Math.max(0, Math.min(1, health / 100)));
</script>

<div class="river-stage google-sans-font">
	<!-- Base polluted river image -->
	<img src="/river-polluted.png" alt="Polluted river" class="layer" />

	<!-- Clean river image fades in smoothly as health rises -->
	<img
		src="/river-healed.png"
		alt="Healthy river with trees, fish, and birds"
		class="layer fade"
		style:opacity={cleanOpacity}
	/>

	<!-- Smog overlay fades out as health rises -->
	<div class="layer smog fade" style:opacity={smogOpacity}></div>

	<span class="health-badge google-sans-font">River Health: {Math.round(health)}%</span>
</div>

<style>
	.river-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 9;
		border-radius: 14px;
		overflow: hidden;
		background: #1e293b;
	}
	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.fade {
		transition: opacity 0.5s ease;
	}
	.smog {
		background: rgba(71, 85, 105, 0.75);
		pointer-events: none;
	}
	.health-badge {
		position: absolute;
		bottom: 12px;
		left: 12px;
		padding: 6px 12px;
		border-radius: 999px;
		background: rgba(15, 23, 42, 0.8);
		color: white;
		font-weight: 700;
	}
</style>
