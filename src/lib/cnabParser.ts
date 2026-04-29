
export function parseCNAB(content: string) {
  return content.split('\n').filter(Boolean).map((line) => ({
    banco: line.substring(0, 3),
    valor: Number(line.substring(152, 165)) / 100 || 0,
    status: line.substring(230, 232),
  }))
}
