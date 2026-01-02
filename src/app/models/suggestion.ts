export interface Suggestion {
  id?: number;
  title: string;
  description: string;
  category: string;
  status: 'en_attente' | 'acceptee' | 'refusee';
  likes: number;
  date?: Date;
}