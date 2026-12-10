import { InfoPage } from '@/components/info-page'
import { QuestionBankBrowser } from '@/components/question-bank-browser'
import { questionBank } from '@/lib/question-bank'

export const metadata = { title: 'The 500-question bank — MindGate', description: 'Explore the original MindGate questions by dimension and difficulty.' }

export default function QuestionBankPage() {
  return <InfoPage eyebrow="500 QUESTIONS · 10 DIMENSIONS" title={<>Questions that<br /><em className="font-serif">open new doors.</em></>} lead="Browse the original MindGate challenge bank. Prompts are shown exactly as supplied; the internal evaluation guidance is intentionally not displayed here.">
    <QuestionBankBrowser questions={questionBank} />
  </InfoPage>
}
