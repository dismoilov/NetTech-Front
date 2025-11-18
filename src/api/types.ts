export type ImageObj = { url: string; name?: string } | null;

export interface CompanyProfile {
  name?: string;
  tagline?: string;
  about_short?: string;
  about_full?: string;
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  logo?: ImageObj;
  hero_image?: ImageObj;
  location_lat?: number | null;
  location_lng?: number | null;
  socials?: Record<string,string>;
}

export interface MenuLink {
  title: string;
  path: string;
  external?: boolean;
  order?: number;
}

export interface Partner {
  name: string;
  url?: string;
  logo?: ImageObj;
  order?: number;
}

export interface Testimonial {
  name: string;
  role?: string;
  company?: string;
  text: string;
  rating: number;
  avatar?: ImageObj;
  initials?: string;
  accent_color?: string;
}

export interface ServiceCategory {
  title: string;
  slug: string;
  description?: string;
  icon_key?: string;
  order?: number;
}

export interface Service {
  title: string;
  slug: string;
  summary?: string;
  description?: string;
  features?: string[];
  icon_key?: string;
  is_featured?: boolean;
  order?: number;
  category: ServiceCategory;
}

export interface Tag {
  name: string;
  slug: string;
}

export interface Project {
  title: string;
  slug: string;
  excerpt?: string;
  date: string;
  tags: Tag[];
  cover_image?: ImageObj;
  is_featured?: boolean;
}

export interface ProjectDetail extends Project {
  content_html?: string;
  content_md?: string;
  client?: string;
  location?: string;
  gallery?: { image: ImageObj; alt?: string; order: number }[];
  services?: { title: string; slug: string; icon_key?: string }[];
}

export interface TeamMember {
  name: string;
  role?: string;
  bio?: string;
  photo?: ImageObj;
  initials?: string;
  socials?: Record<string,string>;
  order?: number;
  active?: boolean;
}

export interface Article {
  title: string;
  slug: string;
  excerpt?: string;
  cover_image?: ImageObj;
  tags: Tag[];
  read_time?: number;
  published_at?: string;
}

export interface ArticleDetail extends Article {
  content_html?: string;
  content_md?: string;
  author?: TeamMember;
  related?: Article[];
}

export interface HomePayload {
  profile: CompanyProfile | null;
  services: Service[];
  projects_featured: Project[];
  team_featured: TeamMember[];
  testimonials: Testimonial[];
  news_latest: Article[];
  partners: Partner[];
}
