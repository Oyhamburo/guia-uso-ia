/** Shape shared by every end-of-part quiz rendered with TechnicalQuiz. */
export type QuizQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  topic: string;
};
