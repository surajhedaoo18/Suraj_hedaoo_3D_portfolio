import { Project, SoftwareItem, CategoryItem, SiteSettings } from '../types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  artistName: 'Suraj Hedaoo',
  professionalTitle: '3D Environment & Unreal Engine Artist',
  status: 'Fresher (Available for Junior / Associate Roles)',
  education: 'Completed 3-Year Professional Course in 3D & Gaming',
  email: 'surajhedaoo11@gmail.com',
  phone: '+91 8976007856',
  location: 'Mumbai, Maharashtra, India',
  logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
  artistPhotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
  resumeUrl: '',
  resumeFileName: 'Suraj_Hedaoo_3D_Artist_Resume.pdf',
  resumeContentText: `SURAJ HEDAOO
3D Environment & Unreal Engine Artist
Email: surajhedaoo11@gmail.com | Phone: +91 8976007856
Location: Mumbai, Maharashtra, India
Status: Fresher (Completed 3-Year Professional Course in 3D & Gaming)

CAREER OBJECTIVE:
Highly motivated 3D Environment and Unreal Engine Artist seeking junior/associate production opportunities in Game Development, Environment Art, Real-Time Visualization, and CGI Content Creation. Committed to applying industry-standard AAA workflows, clean topology, and real-time lighting in collaborative studio environments.

EDUCATION & FORMAL TRAINING:
- Professional 3-Year Diploma / Certification in 3D & Gaming
  Specialized in Real-Time Game Environment Creation, Asset Optimization, and UE5 Sequencer Pipelines.

TECHNICAL SKILLS & WORKFLOWS:
- Real-Time Engines: Unreal Engine 5 (Lumen GI, Nanite Geometry, Sequencer, Volumetric Lighting, Niagara Dust)
- 3D Modeling: Autodesk Maya (Hard-Surface Modeling, High-to-Low Poly Workflows, Quad Topology, UV Unwrapping & UDIMs)
- PBR Texturing: Substance 3D Painter (Smart Material Layering, 4K Map Baking - Normal, AO, Curvature, Roughness)
- LookDev & Offline Rendering: Arnold Renderer (AiStandardSurface Shading, Physical Sky HDRI, Skydome Lighting)
- Post-Production & Video: Adobe Photoshop, Adobe Premiere Pro

PORTFOLIO HIGHLIGHTS:
- Modular Game Environments: Built real-time game-ready environments with optimized draw calls and texel density.
- AAA Prop Creation: Hard-surface assets with baked PBR texture maps and real-time shader setups.
- Real-Time Cinematics: Dynamic lighting, fog, and camera sequences assembled in UE5 Sequencer.

AVAILABILITY:
- Work Modes: Open for Full-Time, Internship, or Freelance roles (Remote, Hybrid, or On-site).
- Joining: Immediate.`,
  bioShort: 'Passionate 3D Environment & Unreal Engine Artist with formal 3-year gaming education, specializing in modular environments, PBR asset creation, and real-time UE5 lighting.',
  bioFull: `Based in Mumbai, Maharashtra, India, I am a dedicated 3D Environment & Unreal Engine Artist focused on constructing real-time game environments, cinematic scenes, and high-detail production props.

Having completed a comprehensive 3-year professional course in 3D & Gaming, I have cultivated a strong foundation in industry-standard AAA workflows. My primary focus revolves around Unreal Engine 5 real-time environment assembly, Lumen global illumination, PBR material creation, and modular asset kitbashing. My toolkit centers on Autodesk Maya for hard-surface modeling and clean quad topology, Substance 3D Painter for PBR texturing and map baking, Arnold Renderer for offline look development, and UE5 Sequencer for real-time cinematography.

Currently available with immediate joining for Junior/Associate roles, Studio Internships, or Freelance contracts (Remote, Hybrid, or On-site), I bring a humble, disciplined work ethic, acute attention to geometric topology and texel density, and an eagerness to collaborate with studio art directors and senior development teams.`,
  careerGoal: `Seeking junior or associate production opportunities in Game Development, Environment Art, Unreal Engine Lighting, and Real-Time Architectural Visualization. Open to Full-Time, Internship, or Freelance contracts across Remote, Hybrid, or On-site studio configurations.`,
  socialLinks: [
    { id: 's1', platform: 'ArtStation', url: 'https://www.artstation.com', enabled: true },
    { id: 's2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/surajhedaoo', enabled: true },
    { id: 's3', platform: 'Instagram', url: 'https://www.instagram.com/surajhedaoo.art', enabled: true },
    { id: 's4', platform: 'YouTube', url: 'https://www.youtube.com/@surajhedaoo3d', enabled: true },
    { id: 's5', platform: 'Behance', url: 'https://www.behance.net/surajhedaoo', enabled: true },
  ],
};

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: 'cat-env', name: 'Environment Art', slug: 'environment', icon: '🏰', description: 'Real-time 3D game environments' },
  { id: 'cat-props', name: 'Props & Assets', slug: 'props', icon: '📦', description: 'AAA hard-surface props & game assets' },
  { id: 'cat-lighting', name: 'Lighting & LookDev', slug: 'lighting', icon: '💡', description: 'UE5 Lumen & Arnold look development' },
  { id: 'cat-cinematic', name: 'Cinematics', slug: 'cinematic', icon: '🎬', description: 'Real-time Sequencer animations' },
];

export const SOFTWARE_LIST: SoftwareItem[] = [
  {
    name: 'Unreal Engine 5',
    category: 'Real-Time Engine',
    iconName: 'Box',
    description: 'Lumen real-time global illumination, Nanite geometry, Sequencer cinematics, volumetric fog & Niagara particle integration.',
    level: 95,
    keyFeatures: ['Lumen & Nanite Workflow', 'Sequencer & Camera Rigging', 'Volumetric Lighting & Fog', 'Material Graph & Shaders']
  },
  {
    name: 'Autodesk Maya',
    category: '3D Modeling & Animation',
    iconName: 'Cpu',
    description: 'High-poly and low-poly hard surface modeling, environment asset layout, clean quad topology, and UV unwrapping for UDIM workflows.',
    level: 90,
    keyFeatures: ['Hard Surface & Prop Modeling', 'Modular Architecture Kitbashing', 'Clean Quad Topology', 'UV Unwrapping & UDIM Layout']
  },
  {
    name: 'Substance 3D Painter',
    category: 'PBR Texturing',
    iconName: 'Palette',
    description: 'Physically based rendering (PBR) texture creation, mesh baking (Normal, Curvature, Ambient Occlusion), and procedural weathering/wear.',
    level: 92,
    keyFeatures: ['Smart Materials & Layering', 'Mesh Map Baking (4K/8K)', 'Realistic Surface Wear & Rust', 'PBR Metalness/Roughness Export']
  },
  {
    name: 'Arnold Renderer',
    category: 'Offline Rendering & LookDev',
    iconName: 'Sparkles',
    description: 'Photorealistic look development, physical sky and area lighting, subsurface scattering, and high-detail offline cinematic rendering.',
    level: 88,
    keyFeatures: ['Physical Sky & Skydome Setup', 'AiStandardSurface LookDev', 'Depth of Field & Motion Blur', 'AOVI Pass Rendering']
  },
  {
    name: 'Adobe Photoshop',
    category: 'Post-Processing & Texturing',
    iconName: 'Image',
    description: 'Texture map refinement, matte painting touch-ups, color grading, and promotional banner composition.',
    level: 85,
    keyFeatures: ['Alpha Masking & Decals', 'Texture Seamless Tiling', 'Concept Overlays', 'Final Color Grading']
  },
  {
    name: 'Adobe Premiere Pro',
    category: 'Cinematic Video Editing',
    iconName: 'Video',
    description: 'Cinematic showreel editing, camera transition pacing, audio track synchronization, and color correction.',
    level: 82,
    keyFeatures: ['Showreel Pacing & Cutting', 'Color Correction & LUTs', 'Cinematic Sound Design Sync', '4K Video Export']
  }
];

export const INITIAL_PROJECTS: Project[] = [];


