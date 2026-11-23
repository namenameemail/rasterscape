export const immutableSplice = <T>(array: T[], start: number, count: number = 0, ...items: T[]): T[] => {
    const newArray = [...array];
    newArray.splice(start, count, ...items);
    return newArray;
}
