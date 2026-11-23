import {getGlContext} from '../gl/GlContext';
import {fitPreviewRect} from '../storage/projectPreviewImage';
import {StoredFrameImage} from '../storage/projectsIdb';

export type LivePreviewBuffer = {
    width: number
    height: number
    canvas: CanvasImageSource
    isGpuAhead: boolean
    texture: WebGLTexture | null
}

export function drawStoredPatternPreview(canvas: HTMLCanvasElement, image: StoredFrameImage | null): void {
    const context = canvas.getContext('2d');

    if (!context) {
        return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    if (image) {
        context.putImageData(new ImageData(new Uint8ClampedArray(image.bytes), image.width, image.height), 0, 0);
    }
}

export function drawLivePatternPreview(canvas: HTMLCanvasElement, buffer?: LivePreviewBuffer): void {
    const context = canvas.getContext('2d');

    if (!context) {
        return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    if (!buffer?.width || !buffer.height) {
        return;
    }

    if (buffer.isGpuAhead && buffer.texture) {
        getGlContext().drawPreviewToCanvas(canvas, buffer.texture, buffer.width, buffer.height, false);
        return;
    }

    const {x, y, width, height} = fitPreviewRect(buffer.width, buffer.height, canvas.width);
    context.drawImage(buffer.canvas, x, y, width, height);
}
