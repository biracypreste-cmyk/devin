export type MediaType = 'movie' | 'series';

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
}

export interface Media {
  id: number | string;
  type: MediaType;
  title: string;
  overview?: string;
  year?: string;
  genres?: string[];
  rating?: number;
  duration?: string;

  // imagens (já normalizadas para URL final)
  posterPath?: string;
  backdropPath?: string;
  banner?: string;
  thumbnail?: string;

  // reprodução
  videoUrl?: string;
}

export interface RawCatalogItem {
  id: number | string;
  title?: string;
  name?: string;
  type?: MediaType | 'tv' | 'movie';
  overview?: string;
  year?: string;
  genres?: string[];
  rating?: number;
  duration?: string;
  posterPath?: string;
  backdropPath?: string;
  banner?: string;
  thumbnail?: string;
  videoUrl?: string;
}

export interface Channel {
  id: string;
  name: string;
  tvgId?: string;
  logo?: string;
  logo_backup?: string;
  groupTitle?: string;
  category?: string;
  url?: string;

  // extras usados na página /live
  epg?: Array<{ title: string; start: string; end: string; description?: string; nextTitle?: string }>;
  alternativeQualities?: QualityOption[];
}

export interface QualityOption {
  quality: string;   // ex: "SD", "HD", "FHD"
  url: string;
}

export interface EpgProgram {
  channelId: string;
  title: string;
  start: number; // epoch ms
  end: number;   // epoch ms
  desc?: string;
}

export interface UserContextType {
  myList: (string | number)[];
  addToMyList: (id: string | number) => void;
  removeFromMyList: (id: string | number) => void;

  watchLater: (string | number)[];
  addToWatchLater: (id: string | number) => void;
  removeFromWatchLater: (id: string | number) => void;

  likes: (string | number)[];
  toggleLike: (id: string | number) => void;

  history: (string | number)[];
  addToHistory: (id: string | number) => void;

  profile: Profile | null;
  setProfile: (p: Profile | null) => void;
}
