export type Department = {
  id: string;
  name: string;
  slug: string;
  description: string;
  vision: string;
  mission: string;
  hod?: string;
  intake?: number;
  programmes: string[];
};

export type ContentItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  date: string;
  href?: string;
};

export type Stat = {
  label: string;
  value: string;
  detail: string;
};
