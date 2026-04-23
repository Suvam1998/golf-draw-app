export function generateDraw() {
  return Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 45) + 1
  )
}

export function getMatches(userScores: number[], draw: number[]) {
  return userScores.filter(s => draw.includes(s)).length
}