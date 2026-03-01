export interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'user';
  first_name?: string;
  last_name?: string;
  created_at: string;
}

export interface CemeterySection {
  id: string;
  name: string;
  description: string;
  coordinates: [number, number]; // [latitude, longitude]
  plots: Plot[];
}

export interface Plot {
  id: string;
  section_id: string;
  plot_number: string;
  coordinates: [number, number];
  status: 'occupied' | 'reserved' | 'available';
  interment?: Interment;
}

export interface Interment {
  id: string;
  plot_id: string;
  first_name: string;
  last_name: string;
  birth_date?: string;
  death_date: string;
  memorial_info?: string;
  media?: Media[];
}

export interface Media {
  id: string;
  interment_id: string;
  type: 'image' | 'video' | 'document';
  url: string;
  caption?: string;
}

export interface FeedbackEntry {
  id: string;
  user_id: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface SearchQuery {
  term: string;
  type: 'name' | 'plot' | 'section';
}

export interface SearchResult {
  type: 'plot' | 'interment' | 'section';
  id: string;
  name: string;
  description: string;
  coordinates: [number, number];
}