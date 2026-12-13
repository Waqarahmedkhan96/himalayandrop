import QuizPage from '@/components/QuizPage';
import { pageMeta } from '@/lib/seo';

export const meta = (lang) => pageMeta('quiz', lang, '/quiz/');

export default function QuizView() {
  return <QuizPage />;
}
