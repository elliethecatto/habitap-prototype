<script>
	let { health = 35 } = $props();
	let cleanOpacity = $derived(Math.max(0, Math.min(1, health / 100)));
</script>

<div class="river-stage">
	<!-- Base layer sizes the container to the exact image aspect ratio (zero cropping) -->
	<img class="base-layer" src="/river-polluted.png" alt="Polluted river" />

	<!-- Crossfades in as riverHealth rises toward 100% -->
	<img
		class="layer fade"
		src="/river-healed.png"
		alt="Clean thriving river"
		style:opacity={cleanOpacity}
	/>

	<span class="health-badge google-sans-font">River Health: {Math.round(health)}%</span>
</div>

<style>
		.river-stage {
		position: relative;
		width: 100%;
		max-width: 230px;
		border-radius: 14px;
		overflow: hidden;
		background: #1e293b;
		border: 2px solid #3DFF91;
	}
	.base-layer {
		display: block;
		width: 100%;
		height: auto;
	}
	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: fill;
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
		bottom: 8px;
		left: 8px;
		padding: 4px 10px;
		font-size: 0.75rem;
		border-radius: 999px;
		background: rgba(15, 23, 42, 0.85);
		color: white;
		font-weight: 700;
	}
</style>
