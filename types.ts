
export interface LevelContent {
  id: number;
  title: string;
  subtitle: string;
  sentences: string[];
  vocabulary: string[];
}

export interface AppState {
  currentLevel: number;
  isComplete: boolean;
}
