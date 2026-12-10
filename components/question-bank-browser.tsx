'use client'

import { useMemo, useState } from 'react'
import type { MindGateQuestion } from '@/lib/question-bank'
import { ArrowUpRight, Search } from 'lucide-react'

const dimensions = ['All dimensions', 'Persistence', 'Deep thinking', 'Cooperation', 'Innovation', 'Observation', 'Ambition', 'Consistency', 'Growth mindset', 'Judgment and open-mindedness', 'Intellectual responsibility']
const difficulties = ['All levels', 'Foundation', 'Applied', 'Advanced']

export function QuestionBankBrowser({ questions }: { questions: MindGateQuestion[] }) {
  const [query, setQuery] = useState('')
  const [dimension, setDimension] = useState('All dimensions')
  const [difficulty, setDifficulty] = useState('All levels')
  const [visibleCount, setVisibleCount] = useState(50)
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase()
    return questions.filter((question) =>
      (dimension === 'All dimensions' || question.dimension === dimension) &&
      (difficulty === 'All levels' || question.difficulty === difficulty) &&
      (!normalized || `${question.id} ${question.dimension} ${question.difficulty} ${question.prompt}`.toLocaleLowerCase().includes(normalized)),
    )
  }, [questions, query, dimension, difficulty])

  return (
    <div className="bank-browser">
      <div className="bank-controls">
        <label className="search-control">
          <Search aria-hidden="true" />
          <span className="sr-only">Search questions</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the question bank" />
        </label>
        <label className="select-control">
          <span className="sr-only">Filter by dimension</span>
          <select value={dimension} onChange={(event) => setDimension(event.target.value)}>
            {dimensions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="select-control">
          <span className="sr-only">Filter by difficulty</span>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            {difficulties.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <p className="bank-result-count" aria-live="polite">Showing {results.length} of {questions.length} questions</p>
      <div className="bank-list">
        {results.slice(0, visibleCount).map((question) => (
          <article className="bank-question" key={question.id}>
            <div className="bank-question-meta"><span>{question.id}</span><span>{question.dimension}</span><span>{question.difficulty}</span></div>
            <p>{question.prompt}</p>
            <ArrowUpRight aria-hidden="true" />
          </article>
        ))}
        {results.length === 0 && <div className="bank-empty">No questions match those filters. Try a different search.</div>}
        {results.length > visibleCount && <button className="load-more-button" type="button" onClick={() => setVisibleCount((current) => Math.min(current + 50, results.length))}>Load 50 more questions</button>}
      </div>
    </div>
  )
}
