export type Service = {
  number: string;
  slug: "web" | "tirasi" | "kanban" | "system" | "interior";
  en: string;
  ja: string;
};

export type NavItem = {
  label: string;
  ja: string;
  href: string;
  hasServices?: boolean;
};
