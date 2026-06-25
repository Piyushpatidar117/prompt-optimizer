export type PromptStyle = 'Professional' | 'Creative' | 'Technical' | 'Beginner' | 'Interview' | 'Detailed';

export type IntentCategory =
  | 'Frontend'
  | 'Backend'
  | 'UI/UX'
  | 'React'
  | 'Node.js'
  | 'Python'
  | 'Marketing'
  | 'Resume'
  | 'Content Writing'
  | 'Research'
  | 'Business'
  | 'Education'
  | 'General';

export interface PromptHistoryItem {
  id: string;
  originalPrompt: string;
  style: PromptStyle;
  intent: IntentCategory;
  score: number;
  timestamp: number;
}

export interface PromptResult {
  originalPrompt: string;
  enhancedPrompt: string;
  aiPrompt: string;
  intent: IntentCategory;
  score: number;
}
