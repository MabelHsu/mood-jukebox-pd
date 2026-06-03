export interface MoodItem {
  id: number;
  title: string;
  title_zh: string;
  icon: string;
  ytId: string;
  vibe: string;
  vibe_zh: string;
  tags: string;
  playlistName?: string;
  playlistUrl?: string;
}

export interface NoteItem {
  id?: string; // Optional id for stable react rendering key
  text: string;
  color: string;
  rot: number;
}

export type LanguageType = "en" | "zh";

export interface TranslationSet {
  title: string;
  subtitle: string;
  pwr: string;
  vibeLabel: string;
  placeholder: string;
  search: string;
  shuffle: string;
  nowHead: string;
  moodMatch: string;
  pressPlay: string;
  play: string;
  pause: string;
  prev: string;
  next: string;
  discHead: string;
  tapPlay: string;
  nowFrom: string;
  cantPlay: string;
  openYt: string;
  notesHead: string;
  notesCap: string;
  notesPlaceholder: string;
  notesAdd: string;
  hint: string;
  playlistHubTitle?: string;
  playlistHubSub?: string;
}
