import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export type MindGateQuestion = {
  id: string
  dimension: string
  difficulty: 'Foundation' | 'Applied' | 'Advanced'
  prompt: string
}

const sourcePath = join(process.cwd(), 'data', 'MindGate_500_Question_Bank.md')
const source = readFileSync(sourcePath, 'utf8')

export const questionBank: MindGateQuestion[] = (() => {
  const lines = source.split(/\r?\n/)
  const questions: MindGateQuestion[] = []
  let dimension = ''
  let current: Omit<MindGateQuestion, 'prompt'> & { lines: string[] } | undefined

  const saveCurrent = () => {
    if (!current) return
    const prompt = current.lines
      .join(' ')
      .replace(/\\\s+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    if (prompt) questions.push({ id: current.id, dimension: current.dimension, difficulty: current.difficulty, prompt })
    current = undefined
  }

  for (const line of lines) {
    const heading = line.match(/^##\s+(.+?)\s+\(50 questions\)/)
    if (heading) {
      saveCurrent()
      dimension = heading[1]
      continue
    }

    const question = line.match(/^\*\*MG-(\d{3})\s+·\s+(Foundation|Applied|Advanced)\*\*\\?\s*$/)
    if (question) {
      saveCurrent()
      current = {
        id: `MG-${question[1]}`,
        dimension,
        difficulty: question[2] as MindGateQuestion['difficulty'],
        lines: [],
      }
      continue
    }

    if (current && line.trim()) current.lines.push(line.trim())
  }

  saveCurrent()
  if (questions.length !== 500) throw new Error(`MindGate question bank must contain 500 questions; found ${questions.length}`)
  return questions
})()
