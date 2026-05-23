export type RoleId =
  | 'vocals'
  | 'leadGuitar'
  | 'bass'
  | 'drums'
  | 'keys'
  | 'synth'
  | 'sax';

export interface Role {
  id: RoleId;
  label: string;
  emoji: string;
  shortLabel: string;
}

export const ROLES: Record<RoleId, Role> = {
  vocals: { id: 'vocals', label: 'Lead Vocals', emoji: '🎤', shortLabel: 'Vocals' },
  leadGuitar: { id: 'leadGuitar', label: 'Lead Guitar', emoji: '🎸', shortLabel: 'Guitar' },
  bass: { id: 'bass', label: 'Bass', emoji: '🪕', shortLabel: 'Bass' },
  drums: { id: 'drums', label: 'Drums', emoji: '🥁', shortLabel: 'Drums' },
  keys: { id: 'keys', label: 'Keys', emoji: '🎹', shortLabel: 'Keys' },
  synth: { id: 'synth', label: 'Synth', emoji: '🎛️', shortLabel: 'Synth' },
  sax: { id: 'sax', label: 'Saxophone', emoji: '🎷', shortLabel: 'Sax' },
};

export const ROLE_IDS: RoleId[] = Object.keys(ROLES) as RoleId[];
