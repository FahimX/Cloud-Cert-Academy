// Lightweight cn() — joins conditional class names (clsx/tailwind-merge-free).
export function cn(...inputs: (string | false | null | undefined)[]): string {
  return inputs.filter(Boolean).join(' ')
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function accuracyColor(pct: number): string {
  if (pct >= 85) return 'text-emerald-500'
  if (pct >= 70) return 'text-amber-500'
  return 'text-red-500'
}

export function readinessLevel(pct: number): { label: string; color: string } {
  if (pct >= 95) return { label: 'Excellent Practice Performance', color: 'text-emerald-500' }
  if (pct >= 85) return { label: 'Strong Preparation', color: 'text-emerald-400' }
  if (pct >= 75) return { label: 'Nearly Ready', color: 'text-cyan-400' }
  if (pct >= 60) return { label: 'Developing', color: 'text-amber-400' }
  if (pct >= 40) return { label: 'Building Knowledge', color: 'text-orange-400' }
  return { label: 'Beginner', color: 'text-red-400' }
}
