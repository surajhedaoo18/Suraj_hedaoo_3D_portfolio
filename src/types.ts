export interface CategoryItem {
  id: string;
  slug: string; // e.g., 'environment', 'props', 'cinematics', 'archviz', 'lookdev'
  name: string; // e.g., 'Environment Art'
  icon: string; // e.g., '🌍', '🎮', '🎬', '🏛', '🎨'
  description?: string;
}

export type PassType = 'final' | 'wireframe' | 'albedo' | 'normal' | 'lighting';

export interface TexturePasses {
  final: string;
  wireframe?: string;
  albedo?: string;
  normal?: string;
  lighting?: string;
}

export interface ProjectSpec {
  polyCount: string;
  triangles: string;
  textureResolution: string;
  mapTypes: string[];
  renderEngine: string;
  targetPipeline: string;
}

export interface ProjectMediaItem {
  id: string;
  type: 'image' | 'video' | 'youtube';
  url: string;
  thumbnailUrl?: string;
  caption?: string;
  description?: string;
  altText?: string;
  displayOrder: number;
}

export interface ProjectSEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface Project {
  id: string;
  slug: string; // Clean URL slug (e.g. "forgotten-ancient-sanctuary")
  title: string;
  category: string; // Category slug (e.g. "environment", "props", "archviz", "cinematics")
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  featured: boolean;
  status: 'published' | 'draft' | 'archived';
  coverImage: string;
  videoUrl?: string;
  youtubeUrl?: string;
  software: string[];
  tags: string[];
  specs: ProjectSpec;
  passes: TexturePasses;
  gallery: ProjectMediaItem[];
  artisticNotes: string[];
  date: string;
  viewsCount: number;
  likesCount: number;
  seo?: ProjectSEO;
}

export interface SoftwareItem {
  name: string;
  category: string;
  iconName: string;
  description: string;
  level: number; // 0 to 100
  keyFeatures: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  company: string;
  email: string;
  role: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SocialLink {
  id: string;
  platform: string; // e.g. 'ArtStation', 'LinkedIn', 'Instagram', 'YouTube', 'Behance'
  url: string;
  enabled: boolean;
}

export interface SiteSettings {
  artistName: string;
  professionalTitle: string;
  status: string;
  education: string;
  email: string;
  phone: string;
  location: string;
  logoUrl?: string;
  artistPhotoUrl?: string;
  logoAltText?: string;
  photoAltText?: string;
  updatedDate?: string;
  updatedBy?: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeContentText: string;
  bioShort: string;
  bioFull: string;
  careerGoal: string;
  socialLinks: SocialLink[];
}

export interface UserState {
  isLoggedIn: boolean;
  username: string;
  role: 'admin' | 'guest';
}

