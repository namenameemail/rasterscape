import {StoredFrameImage} from './projectsIdb';

export const PROJECT_PREVIEW_SIZE = 36;

export function fitPreviewRect(sourceWidth: number, sourceHeight: number, size: number) {
    const ratio = sourceWidth / sourceHeight;
    const width = size * (ratio <= 1 ? ratio : 1);
    const height = size * (ratio > 1 ? 1 / ratio : 1);

    return {
        x: (size - width) / 2,
        y: (size - height) / 2,
        width,
        height,
    };
}

export function createProjectPreviewImage(source: ImageData): StoredFrameImage | null {
    if (!source.width || !source.height) {
        return null;
    }

    const full = new OffscreenCanvas(source.width, source.height);
    full.getContext('2d')!.putImageData(source, 0, 0);

    const preview = new OffscreenCanvas(PROJECT_PREVIEW_SIZE, PROJECT_PREVIEW_SIZE);
    const context = preview.getContext('2d')!;
    const {x, y, width, height} = fitPreviewRect(source.width, source.height, PROJECT_PREVIEW_SIZE);
    context.drawImage(full, x, y, width, height);

    return {
        width: PROJECT_PREVIEW_SIZE,
        height: PROJECT_PREVIEW_SIZE,
        bytes: context.getImageData(0, 0, PROJECT_PREVIEW_SIZE, PROJECT_PREVIEW_SIZE).data.buffer,
    };
}
