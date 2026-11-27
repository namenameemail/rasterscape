export type DragPoint = {
    clientX: number
    clientY: number
    pageX: number
    pageY: number
    movementX: number
    movementY: number
    persist?: () => void
}

const dd = (x: number, y: number) => (-x + y) / Math.sqrt(2);

export const ValueD = {
    VerticalLinear: (() => {
        return (oneInPixels: number) => {
            return (oldValue: any, dx: number, dy: number) => {
                const d = dd(dx, dy);

                const k = Math.pow(Math.E, .005 * Math.abs(d));

                return oldValue - d / oneInPixels * k
            }
        }
    })(),
};
