export const polygonKinkRadius = (radius: number, sides: number, kink: number): number =>
    (kink / 100) * radius * Math.cos(Math.PI / sides)

export const polygonBox = (size: number, sides: number, kink: number): number => {
    const radius = size / 2
    return Math.max(radius, polygonKinkRadius(radius, sides, kink)) * 2
}

export const polygonVertices = (radius: number, sides: number, kink: number): Float32Array => {
    const count = sides * 2
    const kinkRadius = polygonKinkRadius(radius, sides, kink)
    const verts = new Float32Array((count + 1) * 2)
    for (let i = 0; i <= count; i++) {
        const n = i % count
        const angle = -Math.PI / 2 + n * Math.PI / sides
        const r = n % 2 === 0 ? radius : kinkRadius
        verts[i * 2] = Math.cos(angle) * r
        verts[i * 2 + 1] = Math.sin(angle) * r
    }
    return verts
}
