import {PatternService} from "../PatternService";
import {getGlContext} from "../../../../gl/GlContext";
import {profileLogger} from "../../../../utils/profiling/ProfileLogger";
import {frameScheduler, FramePriority} from "../../../../utils/FrameScheduler";

const PREVIEW_PERIOD_MS = 400

export enum PreviewCanvasType {
    Channel = "channel",
    Select = "select"
}
export interface PreviewCanvasItem {
    id: string
    canvas: HTMLCanvasElement,
    type: PreviewCanvasType
}

export class PatternPreviewService {
    patternService: PatternService;

    canvases: PreviewCanvasItem[] = [];

    constructor(patternService: PatternService) {
        this.patternService = patternService;
    }

    private cursor = 0
    private nextAt = 0
    private unsubscribeFrame: (() => void) | null = null

    bindCanvas = (id: string, canvas: HTMLCanvasElement, type: PreviewCanvasType) => {
        const item = {id, canvas, type}
        this.canvases = this.canvases.filter(preview => preview.id !== id)
        this.canvases.push(item)
        this.putImage(item)
    };

    unbindAll = () => {
        this.canvases = []
        this.stopAuto()
    };

    unbindCanvas = (id: string) => {
        this.canvases = this.canvases.filter(preview => preview.id !== id)
    };

    update = () => {
        this.canvases.forEach(this.putImage);
    }

    isAutoUpdateEnabled: number = 0;

    autoUpdate = (enabled: boolean) => {
        this.isAutoUpdateEnabled += enabled ? 1 : -1

        if (this.isAutoUpdateEnabled > 0) {
            if (!this.unsubscribeFrame) {
                this.unsubscribeFrame = frameScheduler.subscribe(
                    `preview:${this.patternService.patternId}`,
                    this.step,
                    FramePriority.Preview,
                )
            }
            return
        }

        this.stopAuto()
    }

    private stopAuto = () => {
        this.unsubscribeFrame?.()
        this.unsubscribeFrame = null
    }

    private step = () => {
        const list = this.canvases
        const count = list.length
        if (!count) return

        const now = performance.now()
        if (now < this.nextAt) return

        this.nextAt = now + PREVIEW_PERIOD_MS / count
        const item = list[this.cursor % count]
        this.cursor = (this.cursor + 1) % count
        this.putImage(item)
    }

    putImage = (previewItem: PreviewCanvasItem) => {
        const buffer = this.patternService.canvasService.buffer;
        if (!buffer?.width || !buffer.height) return;

        const {canvas} = previewItem;
        if (!canvas.width || !canvas.height) return;

        profileLogger.time('canvas.preview', () => {
            const maskService = this.patternService.maskService;
            const maskEnabled = !!maskService.isMaskEnabled;

            if (maskEnabled) {
                const masked = this.patternService.valuesService.ensureMaskedGpu();
                if (masked) {
                    getGlContext().drawPreviewToCanvas(
                        canvas,
                        masked.texture,
                        masked.width,
                        masked.height,
                        !masked.stampFlipY,
                    );
                    return;
                }
            }

            const source = buffer.ensureGpu();
            getGlContext().drawPreviewToCanvas(
                canvas,
                source,
                buffer.width,
                buffer.height,
                false,
            );
        });
    };
}
