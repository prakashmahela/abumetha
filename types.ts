
export interface Position {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  longDescription?: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  description: string;
  longDescription?: string;
  year?: string;
  category?: 'Sports' | 'Politics' | 'Social' | 'Journalism';
  icon: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  content?: string;
  image: string;
  url?: string;
}

export interface VisionPillar {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  tag: string;
  color: string;
}
