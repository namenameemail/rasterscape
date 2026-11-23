import {PatternService} from "../PatternService";
import {EToolType} from "../../../tool/types";
import {EBrushType} from "../../../brush/types";
import {ELineType} from "../../../line/types";
import {ToolService, CanvasServiceEvent} from "./CanvasEventsService/types";
import {CanvasEventHandlers, CanvasEventsService} from "./CanvasEventsService";
import {BrushShape} from "./CanvasEventsService/ToolsServices/brushForm";
import {BrushPattern} from "./CanvasEventsService/ToolsServices/brushPattern";
import {LineSolid} from "./CanvasEventsService/ToolsServices/lineSolid";
import {BrushSelect} from "./CanvasEventsService/ToolsServices/brushSelect";
import {LineSolidPattern} from "./CanvasEventsService/ToolsServices/lineSolidPattern";
import {LineTrailingPattern} from "./CanvasEventsService/ToolsServices/lineTrailingPattern";
import {profileLogger} from "../../../../utils/profiling/ProfileLogger";
import {profileDebug} from "../../../../utils/profileDebug";
import {PatternBuffer} from "./PatternBuffer";
import {patternsService} from "../../../index";
import {stopDrawChanging} from "../../../changing/actions";
import {updateImage} from "../../pattern/actions";
import {updateMask} from "../../mask/actions";


const isBrushType = (value: EBrushType | ELineType): value is EBrushType =>
    value === EBrushType.Shape || value === EBrushType.Select || value === EBrushType.Pattern

const isDrawLineType = (value: EBrushType | ELineType): value is ELineType.Solid | ELineType.SolidPattern | ELineType.TrailingPattern =>
    value === ELineType.Solid || value === ELineType.SolidPattern || value === ELineType.TrailingPattern

export const BrushServiceByType = {
    [EToolType.Brush]: {
        [EBrushType.Shape]: BrushShape,
        [EBrushType.Select]: BrushSelect,
        [EBrushType.Pattern]: BrushPattern
    },
    [EToolType.Line]: {
        [ELineType.Solid]: LineSolid,
        [ELineType.SolidPattern]: LineSolidPattern,
        [ELineType.TrailingPattern]: LineTrailingPattern
    }
};


export class PatternToolService {
    patternService: PatternService;

    canvasEventsService: CanvasEventsService;
    canvasToolService: ToolService | null = null;

    maskCanvasEventsService: CanvasEventsService;
    maskToolService: ToolService | null = null;

    constructor(patternService: PatternService) {
        this.patternService = patternService;


        this.canvasEventsService = new CanvasEventsService(this.canvasEventHandlers, this.patternService.storeService, 'canvas');
        this.maskCanvasEventsService = new CanvasEventsService(this.maskCanvasEventHandlers, this.patternService.storeService, 'mask');

    }

    pushCanvasPositionToStore = (e: MouseEvent) => {
        if (this.maskCanvasEventsService.drawing) {
            return;
        }
        this.patternService.storeService.dispatchPushPosition(e);
    };

    pushMaskPositionToStore = (e: MouseEvent) => {
        if (this.canvasEventsService.drawing) {
            return;
        }
        this.patternService.storeService.dispatchPushPosition(e);
    };

    resetPositionToStore = () => {
        this.patternService.storeService.dispatchResetPosition();
    }

    private finishPointer = (mask: boolean) => {
        const dispatch = this.patternService.storeService.store.dispatch
        const id = this.patternService.patternId
        dispatch(stopDrawChanging())
        if (mask) dispatch(updateMask(id))
        else dispatch(updateImage({id}))
    }

    private bufferSyncMeta = (buffer: PatternBuffer | undefined, role: 'canvas' | 'mask') => ({
        role,
        serial: buffer?.contentSerial,
        gpuAhead: !!buffer?.isGpuAhead,
        premul: buffer?.texturePremul,
    });

    private presentToolResult = () => {
        const buffer = this.patternService.canvasService.buffer;
        if (!buffer) return;

        if (buffer.isGpuAhead) {
            profileDebug('draw', 'present', {...this.bufferSyncMeta(buffer, 'canvas'), path: 'gpu'});
            buffer.presentGl();
            return;
        }

        profileDebug('draw', 'present', {...this.bufferSyncMeta(buffer, 'canvas'), path: 'cpu'});
        this.patternService.canvasService.presentFromCpu();
    };

    private presentCanvasMonitor = () => {
        this.patternService.canvasService.buffer?.present();
    };

    private volumeOrbiting = false

    private isVolumeViewOn = (): boolean => {
        const id = this.patternService.patternId
        return !!this.patternService.storeService.getState().patterns[id]?.video?.params?.volumeViewOn
    }

    private isVolumeOrbitButtons = (e: CanvasServiceEvent): boolean => {
        const ev = e.events[0]
        if (!ev) return false
        const buttons = ev.buttons ?? 0
        return !!(buttons & 2) || !!(buttons & 4)
    }

    private handleVolumePointer = (
        type: 'down' | 'move' | 'up',
        e: CanvasServiceEvent,
    ) => {
        const ev = e.events[0]
        if (!ev) return
        this.patternService.videoService.volumeView.handlePointer({
            type,
            x: ev.offsetX,
            y: ev.offsetY,
            buttons: ev.buttons ?? (type === 'up' ? 0 : 1),
        })
    }

    canvasEventHandlers: CanvasEventHandlers = {
        onClick: (...args) => {
            if (this.volumeOrbiting) return
            this.canvasToolService?.handlers.onClick?.(args[0], this.strokeNeighbor(this.canvasToolService));
            this.presentToolResult();
        },
        onDown: (...args) => {
            if (this.isVolumeViewOn() && this.isVolumeOrbitButtons(args[0])) {
                this.volumeOrbiting = true
                const ev = args[0].events[0]
                ev?.preventDefault()
                const blockMenu = (e: Event) => e.preventDefault()
                document.addEventListener('contextmenu', blockMenu, {once: true})
                this.handleVolumePointer('down', args[0])
                return
            }
            this.canvasToolService?.handlers.onDown?.(...args);
            this.presentCanvasMonitor();
        },
        onDraw: (...args) => {
            if (this.volumeOrbiting || (this.isVolumeViewOn() && this.isVolumeOrbitButtons(args[0]))) {
                this.volumeOrbiting = true
                this.handleVolumePointer('move', args[0])
                return
            }
            profileLogger.time('draw.tool', () => {
                this.canvasToolService?.handlers.onDraw?.(args[0], this.strokeNeighbor(this.canvasToolService));
            });
            this.presentToolResult();
            if (this.patternService.platformerService.isPlaying) {
                this.patternService.platformerService.markWorldDirty('tool.onDraw');
            }
            if (!this.patternService.canvasService.buffer?.isGpuAhead) {
                profileLogger.time('draw.valuesMasked', () => {
                    this.patternService.valuesService.updateMaskedIfNeeded();
                });
            }
        },
        onRelease: (...args) => {
            if (this.volumeOrbiting) {
                this.volumeOrbiting = false
                this.handleVolumePointer('up', args[0])
                return
            }
            this.canvasToolService?.handlers.onRelease?.(...args);
            this.presentToolResult();
            if (this.patternService.platformerService.isPlaying) {
                this.patternService.platformerService.markWorldDirty('tool.onRelease');
            }
            this.patternService.valuesService.update();
        },
        onPointerUp: () => this.finishPointer(false),
        onPushPosition: this.pushCanvasPositionToStore,
        onResetPosition: this.resetPositionToStore,
        onWheel: (e) => {
            if (!this.isVolumeViewOn()) {
                return
            }
            e.preventDefault()
            this.patternService.videoService.volumeView.handleWheel(e.deltaY)
        },
    };

    private strokeNeighbor = (tool?: ToolService) => {
        const state = this.patternService.storeService.getState()
        let patternId: string | null | undefined
        if (tool instanceof BrushPattern) {
            patternId = state.brush.params.paramsByType[EBrushType.Pattern].patternId
        } else if (tool instanceof LineSolidPattern || tool instanceof LineTrailingPattern) {
            patternId = state.line.params.patternId
        }
        if (!patternId) return
        return patternsService.pattern[patternId]?.valuesService
    }

    private presentMaskToolResult = () => {
        const buffer = this.patternService.maskService.buffer;
        if (!buffer) return;

        if (buffer.isGpuAhead) {
            profileDebug('draw', 'present', {...this.bufferSyncMeta(buffer, 'mask'), path: 'gpu'});
            buffer.presentGl();
            return;
        }

        profileDebug('draw', 'present', {...this.bufferSyncMeta(buffer, 'mask'), path: 'cpu'});
        this.patternService.maskService.presentFromCpu();
    };

    private presentMaskMonitor = () => {
        this.patternService.maskService.buffer?.present();
    };

    maskCanvasEventHandlers: CanvasEventHandlers = {
        onClick: (...args) => {
            this.maskToolService?.handlers.onClick?.(args[0], this.strokeNeighbor(this.maskToolService));
            this.presentMaskToolResult();
        },
        onDown: (...args) => {
            this.maskToolService?.handlers.onDown?.(...args);
            this.presentMaskMonitor();
        },
        onDraw: (...args) => {
            profileLogger.time('draw.mask.tool', () => {
                this.maskToolService?.handlers.onDraw?.(args[0], this.strokeNeighbor(this.maskToolService));
            });
            this.presentMaskToolResult();
            if (!this.patternService.maskService.buffer?.isGpuAhead) {
                profileLogger.time('draw.mask.valuesMasked', () => {
                    this.patternService.valuesService.updateMaskedIfNeeded();
                });
            }
        },
        onRelease: (...args) => {
            this.maskToolService?.handlers.onRelease?.(...args);
            this.presentMaskToolResult();
            this.patternService.maskService.buffer?.ensureCpu();
            this.patternService.valuesService.update();
        },
        onPointerUp: () => this.finishPointer(true),
        onPushPosition: this.pushMaskPositionToStore,
        onResetPosition: this.resetPositionToStore,
    };

    bindCanvas = (): PatternService => {
        const {monitor, buffer} = this.patternService.canvasService;

        if (!monitor || !buffer) {
            return this.patternService;
        }

        this.canvasEventsService.bindCanvas(monitor, buffer);
        this.setToolSize(buffer.width, buffer.height);

        return this.patternService;
    };

    unbindCanvas = (): PatternService => {
        this.canvasEventsService.unbindCanvas();

        return this.patternService;
    };

    bindMaskCanvas = (): PatternService => {
        const {monitor, buffer} = this.patternService.maskService;

        if (!monitor || !buffer) {
            return this.patternService;
        }

        this.maskCanvasEventsService.bindCanvas(monitor, buffer);
        this.setToolSize(buffer.width, buffer.height);

        return this.patternService;
    };

    unbindMaskCanvas = (): PatternService => {
        this.maskCanvasEventsService.unbindCanvas();

        return this.patternService;
    };

    bindTool = (tool: EToolType, toolType: EBrushType | ELineType, width?: number, height?: number): PatternService => {
        const Service = tool === EToolType.Brush && isBrushType(toolType)
            ? BrushServiceByType[EToolType.Brush][toolType]
            : tool === EToolType.Line && isDrawLineType(toolType)
                ? BrushServiceByType[EToolType.Line][toolType]
                : undefined

        if (Service) {
            this.canvasToolService = new Service(this.patternService, width, height);
            this.maskToolService = new Service(this.patternService, width, height);
        } else {
            this.canvasToolService = null;
            this.maskToolService = null;
        }

        return this.patternService;
    }

    setToolSize = (width: number, height: number) => {
        this.canvasToolService?.setSize?.(width, height);
        this.maskToolService?.setSize?.(width, height);
    };
}
