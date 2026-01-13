
import { LevelContent } from './types';

export const LEVELS: LevelContent[] = [
  {
    id: 1,
    title: "Level 1",
    subtitle: "Words & Simple Sentences",
    sentences: [
      "I wake up.",
      "I eat rice.",
      "I go to school.",
      "I play ball."
    ],
    vocabulary: ["RICE", "SCHOOL", "BALL"]
  },
  {
    id: 2,
    title: "Level 2",
    subtitle: "Short Phrases & Repeated Patterns",
    sentences: [
      "I wake up at 7.",
      "I eat rice and fish.",
      "I go to school by bus.",
      "I play ball in the park."
    ],
    vocabulary: ["BUS", "FISH", "PARK"]
  },
  {
    id: 3,
    title: "Level 3",
    subtitle: "Short Stories",
    sentences: [
      "I wake up at 7 o'clock.",
      "I wash my face.",
      "I eat rice and fish.",
      "I drink water.",
      "I go to school by bus.",
      "I sit with my friend.",
      "I play ball in the park.",
      "I play with my friends."
    ],
    vocabulary: ["SIT", "PLAY", "FRIEND"]
  },
  {
    id: 4,
    title: "Level 4",
    subtitle: "Descriptive Sentences",
    sentences: [
      "I wake up at 7 o'clock every morning.",
      "I brush my teeth and wash my face.",
      "I eat rice and fish for breakfast.",
      "Sometimes I eat bread and eggs.",
      "I go to school by bus.",
      "My bus is yellow and big.",
      "I play ball in the park after school.",
      "I play with my two friends."
    ],
    vocabulary: ["BRUSH", "TEETH", "FACE", "BREAD", "YELLOW", "EGGS"]
  },
  {
    id: 5,
    title: "Level 5",
    subtitle: "Simple Paragraph",
    sentences: [
      "I wake up at 7 o'clock every day. I brush my teeth and wash my face.",
      "Then, I eat rice and fish for breakfast. Sometimes I eat bread and eggs.",
      "I go to school by bus. The bus is yellow and big.",
      "In the evening, I play ball in the park with my two friends. I am happy every day."
    ],
    vocabulary: ["COMPLETE", "HAPPY", "CONFIDENT"]
  }
];

export const COLORS = {
  primary: "#4ade80", // Green-400
  secondary: "#fbbf24", // Amber-400
  accent: "#60a5fa", // Blue-400
  background: "#f0fdf4"
};
