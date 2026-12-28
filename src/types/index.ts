export type ServiceSlug = "web" | "tirasi" | "kanban" | "system" | "interior";

export type Service = {
  number: string;
  slug: ServiceSlug;
  en: string;
  ja: string;
  image: string;
  imageAlt: string;
  /** Product shots on white need to be shown whole; photographs may be cropped. */
  fit: "cover" | "contain";
};

export type NavItem = { label: string; ja: string; href: string; hasServices?: boolean };

export type Work = {
  client: string;
  /** Romanised name, as on ssdgn.info. */
  en: string;
  category: string;
  industry: string;
  period: string;
  image: string;
  alt: string;
  /** The client's live website, as linked from ssdgn.info. */
  url?: string;
};

export type InteriorProject = {
  slug: string;
  name: string;
  /** Wording from the company's own announcements; absent where none was published. */
  description?: string[];
};

export type NewsEntry = {
  slug: string;
  date: string;
  category: string;
  title: string;
  body: string[];
  images: string[];
};
