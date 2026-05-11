export interface MousePosition {
  x: number;
  y: number;
}

export interface ParallaxValues {
  rotateX: number;
  rotateY: number;
  translateX: number;
  translateY: number;
}

export interface LightningBolt {
  id: number;
  points: { x: number; y: number }[];
  opacity: number;
  width: number;
  hue: number;
  life: number;
  maxLife: number;
}

export interface Sparkle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export interface SocialLink {
  id: string;
  label: string;
  username: string;
  url: string;
  icon: string;
  color: string;
}

export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "tools" | "design";
  icon?: string;
}

export interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltDegree?: number;
  glare?: boolean;
}

export interface GlitchTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p";
  glitchOnHover?: boolean;
  glitchInterval?: number;
}

export interface AnimatedBorderCardProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationDuration?: number;
}
