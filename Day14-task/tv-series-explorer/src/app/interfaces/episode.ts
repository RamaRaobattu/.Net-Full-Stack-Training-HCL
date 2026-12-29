export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string;
  summary: string | null;

  image: {
    medium: string;
    original: string;
  } | null;
}