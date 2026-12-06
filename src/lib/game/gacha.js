export const WILDLIFE_POOL = [
    {
        id: 'ph-eagle',
        name: 'Philippine Eagle',
        status: 'Critically Endangered',
        image: "/wildlife/Philippine-Eagle-Face-2329631336.jpg",
        fact: 'The species is one of the largest eagles in the world in length and wingspan, standing roughly 1 meter (3.3 feet) tall and having an average wingspan of 2 meters (6.6 feet).\nSome individuals, however, have wingspans that measure up to 2.5 meters (8 feet).',
    },
    {
        id: 'vis-leopard-cat',
        name: 'Visayan Leopard Cat',
        status: 'Vulnerable',
        image: "/wildlife/1bce5d_572032624e34456b812c0131eb8915a6~mv2-1586561124.jpg",
        fact: 'Visayan Leopard Cat are primarily nocturnal, becoming most active during the crepuscular hours of dusk and dawn, when prey such as rodents and small birds are most abundant. ',
    },
    {
        id: 'min-pygmy-fbat',
        name: 'Mindanao Pygmy Fruit Bat',
        status: 'Least Concerned',
        image: "/wildlife/mindanao-pygmy-fruit-bat-f9897086-a042-4d1d-bd5c-b12595d6a6d-resize-750-3968965304.jpg",
        fact: 'The Mindanao pygmy fruit bat (Alionycteris paucidentata ) is a species of megabat in the family Pteropodidae (Old World fruit bat).',
    },
    {
        id: 'din-gymnure',
        name: 'Dinagat Gymnure',
        status: 'Endangered',
        image: "wildlife/1280px-Podogymnura_intermedia-348962775.jpg",
        fact: 'The mammal is an evolutionaringly distinct and globally endangered species in the Philippines as identified by the Zoological Society of London in their EDGE species program,\nwhere it ranked 68th out of the thousands of mammal species known to humanity.',
    },
    {
        id: 'pal-beard-pig',
        name: 'Palawan Bearded Pig',
        status: 'Near Threatened',
        image: "wildlife/Palawan-bearded-pig-1024x683-3914469042.jpg",
        fact: 'They are active during the night.\nDuring the day they typically rest in shallow depressions which they dig in sheltered areas.',
    },
    {
        id: 'vis-warty-pig',
        name: 'Visayan Warty Pig',
        status: 'Critically Endangered',
        image: "wildlife/visayan-warty-pig-endangered-species-kahibalo-foundation-philippines-1853678196.jpg",
        fact: 'The Visayan warty pig is extinct on 3 of the 6 main islands where it lived and is in danger of disappearing from the fourth.\nDeforestation has been widespread, so habitat loss is one of the major causes of the sharp decline in numbers, along with hunting.',
    },
    {
        id: 'binturong',
        name: 'Binturong',
        status: 'Vulnerable',
        image: "wildlife/b4be2de77aed27d8b4b0fc5f59799c91-1730148296.jpg",
        fact: 'Binturongs walk with flat feet, like bears and people, resulting in a side-to-side, ambling gait.',
    },
    {
        id: 'ph-flying-lemur',
        name: 'Philippine Flying Lemur',
        status: 'Least Concerned',
        image: "wildlife/Malayan-colugo-Galeopterus-variegatus-3382911531.jpg",
        fact: 'Philippine Flying Lemurs are arboreal and largely nocturnal.\nIt lives in forests, spending the daylight hours in tree holes or hollows about 25-50 m from the ground, though in coconut plantations they will curl up into a ball or hang off a palm frond, all four of their feet close together.',
    },
    {
        id: 'ph-tarsier',
        name: 'Philippine Tarsier',
        status: 'Near Threatened',
        image: "wildlife/eye-structure-tarsier-light-levels-animal-3535939010.jpg",
        fact: 'According to Primate GCAP Report, the total population size of the Philippine tarsier is less than 2,500 individuals, including 700 tarsiers in Bohol’s Forest.\nCurrently, this species is classified on the IUCN Red List as near threatened (NT) and its numbers continue to decrease.',
    },
]

const DROP_WEIGHTS = {
    1: {
        'Least Concerned': 50,
        'Near Threatened': 28,
        Vulnerable: 25,
        Endangered: 14,
        'Critically Endangered': 2,
    },
    2: {
        'Least Concerned': 23,
        'Near Threatened': 30,
        Vulnerable: 25,
        Endangered: 14,
        'Critically Endangered': 6,
    },
    3: {
        'Least Concerned':10,
        'Near Threatened': 22,
        Vulnerable: 28,
        Endangered: 25,
        'Critically Endangered': 15,
    }
};

/** @param {number} riverHealth */
export function diceRoll(riverHealth){
    const stars = riverHealth > 85 ? 3 : riverHealth >= 55 ? 2 : 1;
    const weights = DROP_WEIGHTS[/** @type {1 | 2 | 3} */ (stars)];

    const roll = Math.random() * 100;
    let sum = 0;
    let rollStat = 'Least Concern';

    for (const [status, chance] of Object.entries(weights)){
        sum += chance;
        if (roll < sum) {
            rollStat = status;
            break;
        }
    }
    const matches = WILDLIFE_POOL.filter((c) => c.status == rollStat);
    const pool = matches.length > 0 ? matches : WILDLIFE_POOL;
    return pool[Math.floor(Math.random() * pool.length)];
}