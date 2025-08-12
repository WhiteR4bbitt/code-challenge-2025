import { readFileSync } from 'fs'

/**
 * See index.ts for Info & RULES
*/
export function findSafeReports(input: string): string[] {
  const reports = input.trim().split('\n')
  const safeReports: string[] = []

  for (const report of reports) {
    const levels = report.split(' ').map(Number)

    if (checkReport(levels)) {
      safeReports.push(report)
    }
  }

  return safeReports
}

function checkReport(report: number[]): boolean {
  let isIncreasing

  let isSafe = true

  for (let i = 0; i < report.length; i++) {
    const currentLevel = report[i]
    const nextLevel = report[i + 1]
    const prevLevel = report[i - 1]

    const prevDiff = Math.abs(currentLevel - prevLevel)
    const nextDiff = Math.abs(nextLevel - currentLevel)

    if (isIncreasing === undefined) isIncreasing = nextLevel > currentLevel

    if ((!isIncreasing && nextLevel > currentLevel) || (isIncreasing && nextLevel < currentLevel)) {
      isSafe = false
      break
    } else if (prevDiff < 1 || prevDiff > 3 || nextDiff < 1 || nextDiff > 3) {
      isSafe = false
      break
    }
  }

  return isSafe
}

export function findSafeReportsTolerated(input: string): number[][] {
  const reports = input.trim().split('\n')
  const safeReports: number[][] = []

  for (const report of reports) {
    const levels = report.split(' ').map(Number)
    const safeReport: number[] | null = getReportTolerated(levels)

    if (safeReport) safeReports.push(safeReport)
  }

  return safeReports
}

function getReportTolerated(report: number[]): number[] | null {
  if (checkReport(report)) return report

  for (let i = 0; i < report.length; i++) {
    const safeReport = [...report]

    // Quickly check any non-valid reports by removing one level at a time
    safeReport.splice(i, 1)
    if (checkReport(safeReport)) return safeReport
  }

  return null
}

function solveFromFile() {
  try {
    const input = readFileSync('input.txt', 'utf-8')

    const part1 = findSafeReports(input).length
    const part2 = findSafeReportsTolerated(input).length

    console.log('Part 1:', part1)
    console.log('Part 2:', part2)
  } catch (error) {
    console.error('Error reading file:', error)
  }
}

solveFromFile()
