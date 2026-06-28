export type Service = {
  title: string;
  description: string;
};

export type Project = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  images?: string[];
};

export type Review = {
  name: string;
  date: string;
  quote: string;
};
