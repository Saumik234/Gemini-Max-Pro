export interface AppIdeaCard {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export enum GenerationState {
  IDLE,
  LOADING,
  COMPLETE,
  ERROR
}

export interface GeneratedResponse {
  content: string;
  type: 'code' | 'text';
}