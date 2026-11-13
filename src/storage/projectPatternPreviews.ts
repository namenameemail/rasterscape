import {decodeImageData} from '../utils/imageDataCodec';
import {ProjectPayloadV1} from './projectTypes';

export type ProjectPatternPreview = {
    id: string
    imageData: ImageData | null
};

function getCanvasFromSerializedPattern(pattern: ProjectPayloadV1['patterns'][string] | undefined): ImageData | null {
    const current = pattern?.state.history?.value?.current;
    if (!current || 'frameId' in current && !('canvasImageData' in current)) {
        return null;
    }

    const serialized = (current as {canvasImageData?: Parameters<typeof decodeImageData>[0]}).canvasImageData;
    return decodeImageData(serialized);
}

export function getPatternPreviewsFromPayload(payload: ProjectPayloadV1): ProjectPatternPreview[] {
    return payload.patternOrder.map((patternId) => ({
        id: patternId,
        imageData: getCanvasFromSerializedPattern(payload.patterns[patternId]),
    }));
}
