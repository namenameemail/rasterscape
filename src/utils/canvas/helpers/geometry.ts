/**
 * круг
 */

export const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void => {

    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
};

export const polygon = (ctx: CanvasRenderingContext2D, sides: number, kink: number, radius: number): void => {
    const count = sides * 2
    const kinkRadius = (kink / 100) * radius * Math.cos(Math.PI / sides)
    ctx.beginPath()
    for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + i * Math.PI / sides
        const r = i % 2 === 0 ? radius : kinkRadius
        const x = Math.cos(angle) * r
        const y = Math.sin(angle) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fill()
}