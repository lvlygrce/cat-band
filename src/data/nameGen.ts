const FIRST_NAMES = [
  'Mittens', 'Whiskers', 'Sir Pounce', 'Pickle', 'Biscuit', 'Noodle',
  'Pumpkin', 'Sushi', 'Toast', 'Bean', 'Mochi', 'Tofu', 'Pepper',
  'Olive', 'Luna', 'Marbles', 'Pickles', 'Salem', 'Jasper', 'Hazel',
  'Cleo', 'Felix', 'Loki', 'Nala', 'Oreo', 'Bagel', 'Muffin', 'Cinnamon',
  'Dumpling', 'Truffle', 'Hash Brown', 'Waffle', 'Marshmallow', 'Caramel',
  'Mango', 'Peach', 'Tangerine', 'Espresso', 'Latte', 'Mocha',
  'Pixel', 'Glitch', 'Disco', 'Riff', 'Tempo', 'Bongo', 'Reverb',
];

const LAST_NAMES = [
  'McPaws', 'Whiskerson', 'von Fluff', 'O\'Malley', 'Featherbottom',
  'Snugglepaws', 'Boopington', 'Purrkins', 'Catson', 'Meowstein',
  'Floofenstein', 'Bumblefoot', 'Toebeans', 'Velvet', 'Nightshade',
];

const BREEDS = [
  'Tabby', 'Tuxedo', 'Calico', 'Persian', 'Siamese', 'Maine Coon',
  'Sphynx', 'Ragdoll', 'British Shorthair', 'Scottish Fold', 'Bengal',
  'Bombay', 'Russian Blue', 'Norwegian Forest', 'Munchkin', 'Domestic Shorthair',
];

const BAND_ADJECTIVES = [
  'Velvet', 'Electric', 'Midnight', 'Cosmic', 'Feral', 'Glittering',
  'Lonely', 'Stray', 'Royal', 'Hungry', 'Sleepy', 'Wandering',
  'Neon', 'Ghostly', 'Tiny', 'Furious', 'Salty', 'Mellow',
];

const BAND_NOUNS = [
  'Whiskers', 'Paws', 'Hairballs', 'Catnip', 'Yarn', 'Furballs',
  'Strays', 'Alleys', 'Tabbies', 'Tuxedos', 'Mittens', 'Saucers',
  'Purrs', 'Naps', 'Boxes', 'Lasers', 'Toebeans', 'Moonlit Cats',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomCatName(): string {
  if (Math.random() < 0.35) {
    return `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
  }
  return pick(FIRST_NAMES);
}

export function randomBreed(): string {
  return pick(BREEDS);
}

export function randomBandName(): string {
  const styles = [
    () => `The ${pick(BAND_ADJECTIVES)} ${pick(BAND_NOUNS)}`,
    () => `${pick(BAND_ADJECTIVES)} ${pick(BAND_NOUNS)}`,
    () => `${pick(FIRST_NAMES)} & the ${pick(BAND_NOUNS)}`,
    () => `${pick(BAND_NOUNS)}!`,
  ];
  return pick(styles)();
}

export function randomId(): string {
  return Math.random().toString(36).slice(2, 10);
}
