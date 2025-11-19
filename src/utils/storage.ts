export const save = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const load = <T = any>(key: string): T | null => {
  const raw = localStorage.getItem(key)
  return raw ? (JSON.parse(raw) as T) : null
}
