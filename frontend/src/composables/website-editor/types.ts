export interface HeaderState {
  logo: string;
  nav: {
    home: string;
    promotions: string;
    courses: string;
    resources: string;
    about: string;
  };
}

export interface HeroHighlightItem {
  title: string;
  text: string;
}

export interface HeroState {
  kicker: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  titleHighlight: string;
  titleRest: string;
  paragraph: string;
  skills: string[];
  bookingNote: string;
  ctaLabel: string;
  ctaBangsaen: string;
  ctaSriracha: string;
  highlights: HeroHighlightItem[];
}

export interface BenefitItem {
  icon: string;
  title: string;
  text: string;
}

export interface BenefitsState {
  heading: string;
  items: BenefitItem[];
}

export interface ActivityFormatItem {
  image: string;
  title: string;
  description: string;
}

export interface ActivityFormatsState {
  kicker: string;
  heading: string;
  intro: string;
  items: ActivityFormatItem[];
}

export interface CourseMatcherOptionItem {
  id: 'little' | 'young' | 'challenge' | 'future';
  age: string;
  tag: string;
  title: string;
  description: string;
  skills: string[];
  path: string;
}

export interface CourseMatcherState {
  photo: string;
  photoAlt: string;
  kicker: string;
  heading: string;
  lead: string;
  ctaLabel: string;
  options: CourseMatcherOptionItem[];
}

export interface LearningMethodStepItem {
  number: string;
  title: string;
  description: string;
}

export interface LearningMethodState {
  kicker: string;
  heading: string;
  lead: string;
  photo: string;
  photoAlt: string;
  steps: LearningMethodStepItem[];
}

export interface StudentProjectFeatureItem {
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
}

export interface StudentProjectStackItem {
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
}

export interface StudentProjectsState {
  kicker: string;
  heading: string;
  lead: string;
  feature: StudentProjectFeatureItem;
  stack1: StudentProjectStackItem;
  stack2: StudentProjectStackItem;
}

export interface ParentProofItem {
  number: string;
  title: string;
  description: string;
}

export interface ParentProofState {
  photo1: string;
  photo1Alt: string;
  photo2: string;
  photo2Alt: string;
  photo3: string;
  photo3Alt: string;
  kicker: string;
  heading: string;
  lead: string;
  items: ParentProofItem[];
}

export interface DiscoveryClassState {
  photo: string;
  photoAlt: string;
  photoTag: string;
  photoCaption: string;
  kicker: string;
  heading: string;
  lead: string;
  ctaLabel: string;
  helperText: string;
}

export interface FaqItemState {
  question: string;
  answer: string;
}

export interface FaqState {
  kicker: string;
  heading: string;
  lead: string;
  items: FaqItemState[];
}

export interface GalleryState {
  heading: string;
  paragraph: string;
  courseCertified: string;
  skillBadges: string;
  imageAlt: string;
  certificateImage: string;
}

export interface ActivityPhotoItem {
  src: string;
  alt: string;
}

export interface ActivityGroupItem {
  title: string;
  photos: ActivityPhotoItem[];
}

export interface ActivityGalleryState {
  heading: string;
  groups: ActivityGroupItem[];
}

export interface QuizQuestionItem {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface QuizState {
  heading: string;
  paragraph: string;
  cta: string;
  questions: QuizQuestionItem[];
}

export interface BranchHourItem {
  days: string;
  time: string;
}

export interface BranchItem {
  name: string;
  address: string;
  description: string;
  hours: BranchHourItem[];
  phone: string;
  contactName: string;
  mapEmbedUrl: string;
}

export interface BranchesState {
  heading: string;
  items: BranchItem[];
}

export interface CtaState {
  heading: string;
  paragraph: string;
  button: string;
}

export interface FooterState {
  brandTitle: string;
  brandText: string;
  quickLinks: string;
  courses: string;
  bangsaenLabel: string;
  srirachaLabel: string;
  aboutUs: string;
  resources: string;
  support: string;
  promotion: string;
  lineLabel: string;
  privacyLabel: string;
  copyright: string;
}

export interface PromotionItemState {
  label: string;
  title: string;
  description: string[];
  details?: string[];
  price?: string;
  note?: string;
  likeText?: string;
  likeLabel?: string;
  likeUrl?: string;
  image: string;
}

export interface PromotionsPageState {
  eyebrow: string;
  title: string;
  subtitle: string;
  listHeading: string;
  items: PromotionItemState[];
  cta: {
    eyebrow: string;
    heading: string;
    button: string;
  };
}

export interface CourseItemState {
  badge: string;
  title: string;
  description: string[];
  image: string;
}

export interface CoursesPageState {
  eyebrow: string;
  title: string;
  paragraph: string;
  buttonText: string;
  items: CourseItemState[];
}

export interface ResourceItemState {
  icon: string;
  title: string;
  text: string;
  slug?: string;
  path?: string;
  category?: string;
  readingMinutes?: number;
}

export interface ResourcesPageState {
  eyebrow: string;
  title: string;
  paragraph: string;
  items: ResourceItemState[];
}

export interface AboutPageState {
  eyebrow: string;
  title: string;
  intro: string;
  missionHeading: string;
  missionText: string;
  image: string;
  imageAlt: string;
}

export type CustomSectionLayout = 'text' | 'image' | 'imageText' | 'cards' | 'cta';
export type CustomSectionBackground = 'white' | 'soft' | 'brand';

export interface CustomSectionCard {
  icon: string;
  title: string;
  text: string;
}

export interface CustomBlockItem {
  id: string;
  type: CustomSectionLayout;
  title: string;
  content?: string;
  image?: string;
  imagePosition?: 'left' | 'right';
  items?: CustomSectionCard[];
  buttonLabel?: string;
  buttonUrl?: string;
  background?: CustomSectionBackground;
}

export type CustomBlock = CustomBlockItem;

export interface SectionBlockItem {
  id: string;
  sectionId: string;
  type: 'text' | 'image' | 'icon' | 'shape';
  title?: string;
  content?: string;
  image?: string;
  iconName?: string;
  iconColor?: string;
  shapeType?: 'rounded' | 'rect' | 'circle' | 'badge';
  bgColor?: string;
  borderColor?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  zIndex: number;
  textColor?: string;
  fontSizePx?: number;
  isBold?: boolean;
  isItalic?: boolean;
}

export type EditorLocale = 'th-TH' | 'en-US';
export type ActivePage = 'home' | 'promotions' | 'courses' | 'resources' | 'about';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
export type EditMode = 'edit' | 'view';

export interface SectionNavItem {
  id: string;
  title: string;
  icon: string;
  color: 'green' | 'red' | 'dark';
  isCustomPage?: boolean;
  hidden?: boolean;
}

export interface ThemeSettings {
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
}

export interface ImageSizeSpec {
  width: number;
  height: number;
  label: string;
}

export interface PageSectionItem {
  id: number | string;
  pageName: string;
  locale: string;
  sectionKey: string;
  sectionTitle?: string;
  content?: Record<string, unknown> | Array<unknown> | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface PageDataResponse {
  pageName: string;
  locale: string;
  version?: number;
  sections: Record<string, Record<string, unknown>>;
  navSections: SectionNavItem[];
  themeSettings: ThemeSettings;
  customBlocks: CustomBlockItem[];
  sectionBlocks?: SectionBlockItem[];
  styleOverrides?: Record<string, unknown>;
}

export interface PageVersionResponse {
  pageName: string;
  locale: string;
  version: number;
}

export interface BulkSavePayload {
  pageName: string;
  locale: string;
  sections?: unknown;
  navSections?: SectionNavItem[];
  themeSettings?: ThemeSettings;
  customBlocks?: CustomBlockItem[];
  sectionBlocks?: SectionBlockItem[];
  styleOverrides?: Record<string, unknown>;
}
