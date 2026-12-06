import ALL_CARDS from '#lib/data/cards.json';

/**
 * Filters cards by topic, shuffles them randomly, and deals a fresh round.
 * @param {string} topic
 * @param {number} count
 */
export function buildRoundDeck(topic = 'mixed', count = 8) {
	const pool =
		topic === 'mixed'
			? [...ALL_CARDS]
			: ALL_CARDS.filter((c) => c.topic === topic);

	// Fisher-Yates shuffle
	for (let i = pool.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}

	return pool.slice(0, count);
}
