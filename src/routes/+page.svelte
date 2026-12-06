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
			rollReward();
            screen = 'results';
        }
        else{
		nextCard();
        }
	}

	function nextCard() {
		cursor += 1;
		if (cursor >= cards.length) {
			screen = 'results';
		} else {
			screen = 'playing';
		}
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

{#if screen === 'title'}
<h1>HabiTap</h1>
<p>Selected topic:</p>
<select bind:value={selectedTopic}>
    <option value="mixed">Mixed Topics</option>
    <option value="wildlife">Wildlife (RA 9147 & NAPWC)</option>
    <option value="trash-water">Trash & Water (RA 9003)</option>
    <option value="home-school">Home & School</option>
</select>
<p>Select Mode:</p>
<button onclick={() => startGame('race')}>Race Mode</button>
<button onclick={() => startGame('class')}>Class Mode</button>
{:else if screen === 'playing' && currentCard}
{#if mode === 'race'}
<p>Time Left: <strong>{timeLeft}s</strong></p>
{:else}
<p>Class Mode (Untimed)</p>
{/if}
<h2>{currentCard.prompt}</h2>
<Riverstate health = {riverHealth} />
<p>Help or Harm?</p>
<button onclick={() => submitChoice(true)}>HELP</button>
<button onclick={() => submitChoice(false)}>HARM</button>
{:else}
    <h2>Results!</h2>
    <p>Final River Health: {Math.round(riverHealth)}%</p>
	{#if pulledCard}
		<p><strong>{pulledCard.name}</strong> ({pulledCard.status}) {isNewCard ? '' : ''}</p>
		<p>Fact!: {pulledCard.fact}</p>
		<p>Wildlife animals found: {album.length} / {WILDLIFE_POOL.length}</p>

	{/if}
    <ul>
        {#each missedCards as card (card.id)}
            <li>
                <strong>{card.prompt}</strong> ({card.lawTag})
                <p>{card.fact}</p>
            </li>
        {/each}
    </ul>
    <button onclick={() => screen = 'title'}>Play Again</button>
{/if}