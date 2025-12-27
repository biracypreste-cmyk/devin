
import { Profile } from './types';

export const TMDB_API_KEY = 'ddb1bdf6aa91bdf335797853884b0c1d';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

export const MOCK_PROFILES: Profile[] = [
  { id: '1', name: 'Administrador', avatar: 'https://i.imgur.com/8K9m6wp.png', isKids: false },
  { id: '2', name: 'Convidado', avatar: 'https://picsum.photos/seed/user2/200', isKids: false },
  { id: '3', name: 'Kids', avatar: 'https://picsum.photos/seed/kids/200', isKids: true },
];

// Conteúdo mock removido: o app usa apenas o catálogo local (conteudo/catalog.json).
