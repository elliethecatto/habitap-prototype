<script>
	import Riverstate from '#lib/game/riverstate.svelte';
    import { buildRoundDeck } from '#lib/game/deck.js';
	import { WILDLIFE_POOL, diceRoll } from '#lib/game/gacha.js'
    let screen = $state('title');
	let mode = $state('race');
	let riverHealth = $state(35);
	let timeLeft = $state(60);
	let selectedTopic = $state('mixed');

	/** @type {Array<{ id: number, topic: string, prompt: string, isHelpful: boolean, lawTag: string, fact: string, discussion: string }>} */
	let missedCards = $state([]);

	/** @type {typeof missedCards} */
	let cards = $state([]);
	let cursor = $state(0);

	let currentCard = $derived(cards[cursor] ?? null);

	/** @type {string[]} */
	let album = $state(
		typeof window !== 'undefined'
			? JSON.parse(window.localStorage.getItem('habitap_album') || '[]')
			: []
	);


	/** @type {ReturnType<typeof diceRoll> | null} */
	let pulledCard = $state(null);
	let isNewCard = $state(false);
	let showCardModal = $state(false);
	let deckOpen = $state(false);
	let unlockedSpecies = $derived(WILDLIFE_POOL.filter((s) => album.includes(s.id)));
	let isInspecting = $state(false);


	/** @param {boolean} choseHelp */
	function submitChoice(choseHelp) {
		if (!currentCard) return;

		const isCorrect = choseHelp === currentCard.isHelpful;

		if (isCorrect) {
			riverHealth = Math.min(100, riverHealth + 9);
		} else {
			riverHealth = Math.max(0, riverHealth - 10);
			missedCards.push(currentCard);
		}
        if (riverHealth >= 100){
			showCardModal = true;
			rollReward();
            screen = 'results';
        }
        else{
		nextCard();
        }
	}

	function quitToTitle() {
	cards = [];
	missedCards = [];
	cursor = 0;
	screen = 'title';
	}


	function nextCard() {
		cursor += 1;
		if (cursor >= cards.length) {
			screen = 'results';
		} else {
			screen = 'playing';
		}
	}

	/** @param {(typeof WILDLIFE_POOL)[number]} species */
	function inspectCard(species) {
	pulledCard = species;
	isNewCard = false;
	isInspecting = true;
	deckOpen = false;
	showCardModal = true;
	}



	/** @param {'race' | 'class'} chosenMode */
	function startGame(chosenMode) {
        cards = buildRoundDeck(selectedTopic, 10);
		cursor = 0;
		missedCards = [];
		riverHealth = 35;
		mode = chosenMode;
		timeLeft = 60;
		screen = 'playing';
		deckOpen = false;
	}

	$effect(() => {
		if (screen === 'playing' && mode === 'race') {
			const timer = setInterval(() => {
				timeLeft -= 1;
				if (timeLeft <= 0) {
					timeLeft = 0;
					screen = 'results';
				}
			}, 1000);
			return () => clearInterval(timer);
		}
	});

	function rollReward() {
	pulledCard = diceRoll(riverHealth);

	if (!album.includes(pulledCard.id)) {
		isNewCard = true;
		album = [...album, pulledCard.id];
		if (typeof window !== 'undefined') {
			window.localStorage.setItem('habitap_album', JSON.stringify(album));
		}
	} else {
		isNewCard = false;
	}
}
</script>

{#if screen !== 'title'}
	<div class="top-bar">
		<button class="back-btn" onclick={quitToTitle}>← Back</button>
	</div>
{/if}


<div class="center box">
	{#if screen === 'title'}
		<h1 class="jersey-10-regular">HabiTap</h1>
		<p class="google-sans-font">Selected topic:</p>
		<select bind:value={selectedTopic} class="google-sans-font">
			<option value="mixed">Mixed Topics</option>
			<option value="wildlife">Wildlife (RA 9147 & NAPWC)</option>
			<option value="trash-water">Trash & Water (RA 9003)</option>
			<option value="home-school">Home & School</option>
		</select>

		<p class="google-sans-font">Select Mode:</p>
		<div class="row google-sans-font">
			<button onclick={() => startGame('race')}>Race Mode</button>
			<button onclick={() => startGame('class')}>Class Mode</button>
		</div>

	{:else if screen === 'playing' && currentCard}
		{#if mode === 'race'}
			<p class="google-sans-font">Time Left: <strong>{timeLeft}s</strong></p>
		{:else}
			<p class="google-sans-font">Class Mode (Untimed)</p>
		{/if}
		<h2 class="jersey-10-regular-small">{currentCard.prompt}</h2>
		<Riverstate health={riverHealth} />
		<p class="google-sans-font">Help or Harm?</p>

		<div class="row google-sans-font">
			<button onclick={() => submitChoice(true)}>HELP</button>
			<button onclick={() => submitChoice(false)} class="button-harm">HARM</button>
		</div>

	{:else}
		<h2 class="jersey-10-regular-small">Results!</h2>
		<p class="google-sans-font">Final River Health: {Math.round(riverHealth)}%</p>
		<p class="google-sans-font">Wildlife animals found: {album.length} / {WILDLIFE_POOL.length}</p>

		{#if missedCards.length > 0}
			<ul>
				{#each missedCards as card (card.id)}
					<li>
						<strong class="google-sans-font">{card.prompt}</strong> ({card.lawTag})
						<p class="google-sans-font">{card.fact}</p>
					</li>
				{/each}
			</ul>
		{/if}

		<button onclick={() => (screen = 'title')}>Play Again</button>
	{/if}
</div>

<!-- Pop-out modal sits OUTSIDE .center.box so position: fixed covers the full screen -->
{#if showCardModal && pulledCard}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="gacha-backdrop" onclick={() => (showCardModal = false)}>
		<div class="gacha-card google-sans-font" data-status={pulledCard.status} onclick={(e) => e.stopPropagation()}>
			<div class="card-header">
				<span class="status-tag">{pulledCard.status}</span>
				{#if isNewCard}
					<span class="new-tag">NEW</span>
				{/if}
			</div>

			<div class="card-art">
				{#if pulledCard.image}
					<img src={pulledCard.image} alt={pulledCard.name} />
				{:else}
					<span>No Image</span>
				{/if}
			</div>

			<div class="card-body">
				<h3>{pulledCard.name}</h3>
				<p>{pulledCard.fact}</p>
			</div>

			<button
	class="claim-btn"
	onclick={() => {
		showCardModal = false;
		if (isInspecting) deckOpen = true;
	}}
>
	{isInspecting ? 'Close' : 'Collect'}
</button>

		</div>
	</div>
{/if}

{#if screen === 'title' || screen === 'results'}
	<!-- Dark backdrop when deck is fanned open -->
	{#if deckOpen}
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<div class="deck-backdrop" onclick={() => (deckOpen = false)}></div>
	{/if}

	<div class="deck-dock google-sans-font">
		<!-- Fanned-out cards spreading upward -->
		<div class="deck-fan" class:open={deckOpen}>
			{#each unlockedSpecies as species, i (species.id)}
				{@const offset = i - (unlockedSpecies.length - 1) / 2}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<div
					class="fan-card"
					data-status={species.status}
					style:--i={i}
					style:--offset={offset}
					onclick={() => inspectCard(species)}
				>
					<span class="fan-status">{species.status}</span>
					<div class="fan-art">
						{#if species.image}
							<img src={species.image} alt={species.name} />
						{:else}
							<span>?</span>
						{/if}
					</div>
					<strong>{species.name}</strong>
				</div>
			{/each}
		</div>

		<!-- Stacked corner deck trigger -->
		<button class="deck-pile" onclick={() => (deckOpen = !deckOpen)}>
			<span class="pile-back"></span>
			<span class="pile-front">
				<strong>Field Deck</strong>
				<small>{album.length} / {WILDLIFE_POOL.length}</small>
			</span>
		</button>
	</div>
{/if}
