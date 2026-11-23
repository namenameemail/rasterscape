/**
 * очистить канвас
 */

export const clearCanvas = (canvas: HTMLCanvasElement): void => {
    const context = canvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
};
/**
 * создать вспомогательный канвас
 */

export type HelperCanvas = {
    canvas: HTMLCanvasElement
    context: CanvasRenderingContext2D
    clear: Function
}
export const createHelperCanvas = (canvas: HTMLCanvasElement, context?: CanvasRenderingContext2D | null): HelperCanvas => {
    const ctx = context || canvas.getContext('2d', {willReadFrequently: true});
    if (!ctx) throw new Error('no 2d context');

    const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height);

    return {
        canvas, context: ctx, clear
    }
};

export const createCanvas = (width: number, height: number): HelperCanvas => {
    const canvas = document.createElement('canvas');

    canvas.width = width;
    canvas.height = height;

    return createHelperCanvas(canvas);
};
