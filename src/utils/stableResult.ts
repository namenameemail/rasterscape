export const stableResult = <T>(equal: (prev: T, next: T) => boolean) => {
    let prev: T
    let hasPrev = false
    return (next: T): T => {
        if (hasPrev && equal(prev, next)) return prev
        hasPrev = true
        prev = next
        return next
    }
}

export const shallowArrayEqual = <T>(prev: T[], next: T[]) =>
    prev.length === next.length && prev.every((item, index) => item === next[index])

export const shallowRecordEqual = <T>(prev: Record<string, T>, next: Record<string, T>) => {
    const prevKeys = Object.keys(prev)
    const nextKeys = Object.keys(next)
    return prevKeys.length === nextKeys.length && prevKeys.every(key => prev[key] === next[key])
}
