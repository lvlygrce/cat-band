export type Pattern = 'solid' | 'tabby' | 'tuxedo' | 'calico' | 'spotted';

export type HatId =
  | 'none'
  | 'beret'
  | 'topHat'
  | 'beanie'
  | 'cowboy'
  | 'crown'
  | 'headphones'
  | 'bandana'
  | 'wizard'
  | 'cap';

export type AccessoryId =
  | 'none'
  | 'glasses'
  | 'sunglasses'
  | 'bowtie'
  | 'scarf'
  | 'collar'
  | 'monocle';

export interface Hat {
  id: HatId;
  label: string;
}

export interface Accessory {
  id: AccessoryId;
  label: string;
}

export const FUR_COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'cream', label: 'Cream', hex: '#f6e6cf' },
  { id: 'ginger', label: 'Ginger', hex: '#e89a5c' },
  { id: 'chocolate', label: 'Chocolate', hex: '#8a5a3b' },
  { id: 'midnight', label: 'Midnight', hex: '#2b2440' },
  { id: 'snow', label: 'Snow', hex: '#fbfaf6' },
  { id: 'ash', label: 'Ash', hex: '#9aa0ad' },
  { id: 'lilac', label: 'Lilac', hex: '#c8b4e0' },
  { id: 'rose', label: 'Rose', hex: '#f0b7c4' },
  { id: 'mint', label: 'Mint', hex: '#b6e0c8' },
  { id: 'sky', label: 'Sky', hex: '#a9d2f0' },
];

export const PATTERNS: { id: Pattern; label: string }[] = [
  { id: 'solid', label: 'Solid' },
  { id: 'tabby', label: 'Tabby' },
  { id: 'tuxedo', label: 'Tuxedo' },
  { id: 'calico', label: 'Calico' },
  { id: 'spotted', label: 'Spotted' },
];

export const EYE_COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'emerald', label: 'Emerald', hex: '#3ec27b' },
  { id: 'amber', label: 'Amber', hex: '#e8a83a' },
  { id: 'sapphire', label: 'Sapphire', hex: '#3f7be0' },
  { id: 'rose', label: 'Rose', hex: '#e76aa3' },
  { id: 'violet', label: 'Violet', hex: '#9a5be0' },
  { id: 'gold', label: 'Gold', hex: '#f3c945' },
];

export const HATS: Hat[] = [
  { id: 'none', label: 'No hat' },
  { id: 'beret', label: 'Beret' },
  { id: 'topHat', label: 'Top Hat' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'cowboy', label: 'Cowboy' },
  { id: 'crown', label: 'Crown' },
  { id: 'headphones', label: 'Headphones' },
  { id: 'bandana', label: 'Bandana' },
  { id: 'wizard', label: 'Wizard' },
  { id: 'cap', label: 'Cap' },
];

export const ACCESSORIES: Accessory[] = [
  { id: 'none', label: 'None' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'sunglasses', label: 'Sunglasses' },
  { id: 'bowtie', label: 'Bowtie' },
  { id: 'scarf', label: 'Scarf' },
  { id: 'collar', label: 'Collar' },
  { id: 'monocle', label: 'Monocle' },
];

export const HAT_COLORS = [
  '#e74c5b',
  '#3a7bd5',
  '#3ec27b',
  '#f3c945',
  '#9a5be0',
  '#2b2440',
  '#f0b7c4',
  '#e89a5c',
];

export const ACCESSORY_COLORS = [
  '#2b2440',
  '#e74c5b',
  '#3a7bd5',
  '#f3c945',
  '#3ec27b',
  '#9a5be0',
];
