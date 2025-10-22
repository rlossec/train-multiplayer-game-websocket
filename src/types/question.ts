export interface Question {
  question: string;
  options: string[];
  correct_answer: string;
  question_points: number;
  category: string;
}

export interface QuestionOptionProps {
  option: string;
  index: number;
  isCorrect?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
}
