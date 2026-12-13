export function parseJson(text: string | null): unknown {
  if (text === null) {
    return null
  }

  try {
    const value: unknown = JSON.parse(text)
    return value
  } catch {
    return null
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
