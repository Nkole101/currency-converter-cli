export const THEMES = [
  { id: 'default', name: 'Default', swatch: ['#16655c', '#f3f4f6'] },
  { id: 'midnight', name: 'Midnight', swatch: ['#2fa393', '#101114'] },
  { id: 'worldcup', name: 'World Cup', swatch: ['#ffcd00', '#0b7a3c'] },
  { id: 'sunset', name: 'Sunset', swatch: ['#ff6b35', '#2b1055'] },
  { id: 'custom', name: 'Custom', swatch: null },
]

export const CUSTOM_FIELDS = [
  { key: 'bg', label: 'Background' },
  { key: 'cardBg', label: 'Card' },
  { key: 'text', label: 'Text' },
  { key: 'textMuted', label: 'Muted text' },
  { key: 'border', label: 'Border' },
  { key: 'accent', label: 'Accent' },
  { key: 'accentHover', label: 'Accent hover' },
]

export const CUSTOM_VAR_MAP = {
  bg: '--bg',
  cardBg: '--card-bg',
  text: '--text',
  textMuted: '--text-muted',
  border: '--border',
  accent: '--accent',
  accentHover: '--accent-hover',
}

export const DEFAULT_CUSTOM_THEME = {
  bg: '#f3f4f6',
  cardBg: '#ffffff',
  text: '#16171d',
  textMuted: '#6b6375',
  border: '#e5e4e7',
  accent: '#16655c',
  accentHover: '#124f48',
}
