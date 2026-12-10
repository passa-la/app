const pad = (n: number) => String(n).padStart(2, '0')

export const clock = (secs: number) => `${pad(Math.floor(secs / 60))}:${pad(secs % 60)}`
