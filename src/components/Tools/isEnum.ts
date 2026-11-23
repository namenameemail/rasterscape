export const isEnum = <T extends string>(value: unknown, enumObject: Record<string, T>): value is T =>
    Object.values(enumObject).some(item => item === value)
