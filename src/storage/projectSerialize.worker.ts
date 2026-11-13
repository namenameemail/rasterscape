import {encodeRawImage} from '../utils/imageDataBinary';
import {int32ArrayJsonReplacer} from '../utils/int32ArrayJson';
import {persistProjectSave} from './projectPersist';
import {createProjectPreviewImage} from './projectPreviewImage';
import {ProjectPreviewRecord} from './projectsIdb';
import {
    ProjectPayloadV1,
    SerializedHistoryState,
    SerializedPattern,
    SerializedPatternHistoryItem,
} from './projectTypes';
import {
    ProjectSerializeError,
    ProjectSerializeRequest,
    ProjectSerializeResponse,
    RawHistoryItemPayload,
} from './projectSerializeTypes';

function encodeHistoryItem(item: RawHistoryItemPayload | null): SerializedPatternHistoryItem | null {
    if (!item) {
        return null;
    }

    if ('frameId' in item) {
        return {frameId: item.frameId};
    }

    return {
        canvasImageData: item.canvas
            ? encodeRawImage(item.canvas.width, item.canvas.height, item.canvas.bytes)
            : null,
        maskImageData: item.mask
            ? encodeRawImage(item.mask.width, item.mask.height, item.mask.bytes)
            : null,
    };
}

function encodeHistory(history: ProjectSerializeRequest['patterns'][string]['state']['history']): SerializedHistoryState | undefined {
    if (!history) {
        return undefined;
    }

    return {
        params: history.params,
        value: {
            before: history.value.before.map(item => encodeHistoryItem(item) || {canvasImageData: null, maskImageData: null}),
            after: history.value.after.map(item => encodeHistoryItem(item) || {canvasImageData: null, maskImageData: null}),
            current: encodeHistoryItem(history.value.current),
        },
    };
}

function buildPayload(request: ProjectSerializeRequest): ProjectPayloadV1 {
    const patterns: Record<string, SerializedPattern> = {};

    request.patternOrder.forEach((patternId) => {
        const raw = request.patterns[patternId];
        if (!raw) {
            return;
        }

        const {history, ...rest} = raw.state;

        patterns[patternId] = {
            state: {
                ...rest,
                history: encodeHistory(history),
            },
        };
    });

    return {
        version: 1,
        patternOrder: request.patternOrder,
        activePatternId: request.activePatternId,
        patterns,
        changeFunctions: request.changeFunctions,
        changingValues: request.changingValues,
        dependencies: request.dependencies,
        tool: request.tool,
        brush: request.brush,
        line: request.line,
        selectTool: request.selectTool,
        color: request.color,
    };
}

function buildPreview(request: ProjectSerializeRequest): ProjectPreviewRecord {
    return {
        projectId: request.projectId,
        patterns: request.patternOrder.map((patternId) => {
            const current = request.patterns[patternId]?.state.history?.value.current;
            const canvas = current && !('frameId' in current) ? current.canvas : null;

            return {
                id: patternId,
                image: canvas
                    ? createProjectPreviewImage(new ImageData(new Uint8ClampedArray(canvas.bytes), canvas.width, canvas.height))
                    : null,
            };
        }),
    };
}

async function persistRequest(request: ProjectSerializeRequest): Promise<ProjectSerializeResponse> {
    const preview = buildPreview(request);
    const payload = buildPayload(request);
    const buffer = new TextEncoder().encode(JSON.stringify(payload, int32ArrayJsonReplacer)).buffer;
    const meta = await persistProjectSave({
        projectId: request.projectId,
        name: request.name,
        buffer,
        frames: request.frames,
        keepFrameIds: request.keepFrameIds,
        preview,
    });

    return {id: request.id, meta};
}

self.onmessage = (event: MessageEvent<ProjectSerializeRequest>) => {
    const request = event.data;

    void persistRequest(request).then(
        response => {
            self.postMessage(response);
        },
        error => {
            const response: ProjectSerializeError = {
                id: request.id,
                error: error instanceof Error ? error.message : String(error),
            };
            self.postMessage(response);
        },
    );
};

export type {};
