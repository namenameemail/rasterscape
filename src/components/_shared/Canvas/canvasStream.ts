export const canvasStream = (canvas: HTMLCanvasElement): MediaStream | undefined => {
    if (!('captureStream' in canvas)) return
    const capture = canvas.captureStream
    if (typeof capture !== 'function') return
    const stream = capture.call(canvas, 25)
    if (!(stream instanceof MediaStream)) return
    return stream
}
