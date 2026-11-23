import {getRandomColor} from "../../../../../../utils/utils";
import {ELineRandomType} from "../../../../../../store/line/types";
import {createCanvas, HelperCanvas} from "../../../../../../utils/canvas/helpers/base";
import {drawMasked} from "../../../../../../utils/canvas/helpers/draw";
import {CanvasServiceEvent, ToolHandlers, ToolService} from "../types";
import {bufferForDrawCanvas} from "../drawTarget";
import {PatternService} from "../../../PatternService";
import {ERepeatsType} from "../../../../repeating/types";
import {paintCoverage} from "../../../../repeating/coverage";
import {RepeatCopy, PatternBuffer} from "../../PatternBuffer";
import {buildStroke} from "../../../../../../gl/strokeMesh";
import {StrokeDraw} from "../../../../../../gl/strokeDraw";
import {profileDebug} from "../../../../../../utils/profileDebug";

const hexRgb = (hex: string): [number, number, number] => {
    const n = parseInt(hex.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export class LineSolid implements ToolService {
    patternService: PatternService;

    trails: Record<string, {x: number, y: number}[]> = {};
    painted: Record<string, number> = {};
    colors: Record<string, string> = {};
    shapes: Record<string, HelperCanvas> = {};
    flatShape?: HelperCanvas;
    originX = 0;
    originY = 0;
    geomKey = '';
    styleKey = '';
    refId?: string;
    flat = false;
    cpuBase?: HelperCanvas;
    helperCanvas1: HelperCanvas;
    helperCanvas2: HelperCanvas;
    handlers: ToolHandlers = {};
    draw: boolean = false;
    private repeatDest?: PatternBuffer;

    constructor(patternService: PatternService, _width?: number, _height?: number) {
        this.patternService = patternService;

        const width = _width || this.patternService.canvasService.canvas?.width || 50;
        const height = _height || this.patternService.canvasService.canvas?.height || 50;

        this.helperCanvas1 = createCanvas(width, height);
        this.helperCanvas2 = createCanvas(width, height);

        this.handlers = {
            onDraw: this.lineDraw,
            onClick: this.lineDraw,
            onRelease: () => {
                this.draw = false;
                this.trails = {};
                this.painted = {};
                this.colors = {};
                this.shapes = {};
                this.flatShape = undefined;
                this.geomKey = '';
                this.styleKey = '';
                this.refId = undefined;
                this.flat = false;
                this.cpuBase = undefined;
                const dest = this.repeatDest;
                this.repeatDest = undefined;
                dest?.endRepeat();
                profileDebug('draw', 'lineSolid.endRepeat', {
                    target: dest === this.patternService.maskService.buffer ? 'mask'
                        : dest === this.patternService.canvasService.buffer ? 'canvas'
                        : dest ? 'other' : 'none',
                    serial: dest?.contentSerial,
                });
            }
        };
    }

    setSize = (width: number, height: number) => {
        this.helperCanvas1.canvas.width = width;
        this.helperCanvas2.canvas.width = width;
        this.helperCanvas1.canvas.height = height;
        this.helperCanvas2.canvas.height = height;
        this.flatShape = undefined;
        this.shapes = {};
        this.painted = {};
        this.geomKey = '';
        this.cpuBase = undefined;
    };

    lineDraw = (brushEvent: CanvasServiceEvent) => {
        const {context, events} = brushEvent;

        if (!events[0]) return;

        const state = this.patternService.storeService.getState();
        const pattern = state.patterns[this.patternService.patternId];
        const {width, height} = pattern;
        const {size, opacity, compositeOperation, cap, join, random, stamp} = state.line.params;
        const points = state.position.coordinates[0] ?? [];
        if (!points.length) return;

        const clipMask = this.patternService.selectionService.maskCanvas;
        const dest = bufferForDrawCanvas(this.patternService, brushEvent.canvas);
        const useGpu = !!dest;
        const repeating = pattern.repeating
        const flatNow = !!pattern.config.repeating && repeating?.params.type === ERepeatsType.FlatGrid;

        if (!this.draw) {
            this.draw = true;
            this.trails = {};
            this.painted = {};
            this.colors = {};
            this.shapes = {};
            this.flatShape = undefined;
            this.geomKey = '';
            this.refId = points[0].id;
            this.flat = flatNow;
            this.cpuBase = undefined;
        } else if (this.flat !== flatNow) {
            this.flat = flatNow;
            this.painted = {};
            this.flatShape = undefined;
            this.shapes = {};
            this.geomKey = '';
        }

        points.forEach(({x, y, id}) => {
            const pointId = id ?? 'undefined'
            if (!this.trails[pointId]) this.trails[pointId] = [];
            this.trails[pointId].push({x, y});
            if (!this.colors[pointId]) this.colors[pointId] = getRandomColor();
        });

        const ref = points.find(({id}) => id === this.refId) ?? points[0];
        const refId = ref.id ?? 'undefined'
        this.refId = refId;
        const ready = points.some(({id}) => this.trails[id ?? 'undefined'].length >= 2);
        if (!ready) return;

        if (size <= 0) {
            if (useGpu && dest && !stamp) {
                this.repeatDest = dest;
                dest.beginRepeat();
                dest.compositeStrokesGpu([], opacity, clipMask, compositeOperation);
            }
            return;
        }

        const styleKey = `${size}|${cap}|${join}`;
        if (styleKey !== this.styleKey) {
            this.styleKey = styleKey;
            this.painted = {};
        }

        if (useGpu && dest) {
            const flatMesh = this.flat
                ? buildStroke(this.trails[refId] ?? [], size, cap, join)
                : null;
            const strokes: StrokeDraw[] = points.map(({x, y, id}) => {
                const pointId = id ?? 'undefined'
                const color = this.colors[pointId] ?? getRandomColor()
                return {
                    mesh: flatMesh ?? buildStroke(this.trails[pointId] ?? [], size, cap, join),
                    dx: this.flat ? x - ref.x : 0,
                    dy: this.flat ? y - ref.y : 0,
                    color: hexRgb(random === ELineRandomType.OnFrame ? getRandomColor() : color),
                }
            });
            const mesh = strokes[0]?.mesh;
            profileDebug('draw', 'solidRepeats', {
                flat: this.flat,
                copies: strokes.length,
                verts: mesh ? mesh.length / 2 : 0,
                dx: strokes[0]?.dx,
                dy: strokes[0]?.dy,
                x0: mesh?.[0],
                y0: mesh?.[1],
                x1: mesh?.[2],
                y1: mesh?.[3],
                target: dest === this.patternService.maskService.buffer ? 'mask' : 'canvas',
                serial: dest.contentSerial,
            });
            if (stamp) {
                dest.compositeStrokesGpu(strokes, opacity, clipMask, compositeOperation, false);
                return;
            }
            this.repeatDest = dest;
            dest.beginRepeat();
            dest.compositeStrokesGpu(strokes, opacity, clipMask, compositeOperation);
            return;
        }

        if (this.flat) {
            this.ensureFlat(width, height, size);
            const shape = this.flatShape
            if (!shape) return
            const trail = this.trails[refId] ?? [];
            this.painted[refId] = paintCoverage(
                shape,
                trail,
                this.painted[refId] ?? 0,
                this.originX,
                this.originY,
                size,
                cap,
                join,
            );
        } else {
            points.forEach(({id}) => {
                const pointId = id ?? 'undefined'
                if (!this.shapes[pointId]) this.shapes[pointId] = createCanvas(width, height);
                this.painted[pointId] = paintCoverage(
                    this.shapes[pointId],
                    this.trails[pointId],
                    this.painted[pointId] ?? 0,
                    0,
                    0,
                    size,
                    cap,
                    join,
                );
            });
        }

        const copies: RepeatCopy[] = [];
        points.forEach(({x, y, id}) => {
            const pointId = id ?? 'undefined'
            const shape = this.flat ? this.flatShape : this.shapes[pointId]
            if (!shape) return
            const color = this.colors[pointId] ?? getRandomColor()
            copies.push({
                canvas: shape.canvas,
                dx: this.flat ? x - ref.x : 0,
                dy: this.flat ? y - ref.y : 0,
                color: hexRgb(random === ELineRandomType.OnFrame ? getRandomColor() : color),
                originX: this.flat ? this.originX : 0,
                originY: this.flat ? this.originY : 0,
            })
        });

        if (!this.cpuBase) {
            this.cpuBase = createCanvas(width, height);
            this.cpuBase.context.drawImage(context.canvas, 0, 0);
        }

        const layer = this.helperCanvas1;
        layer.context.setTransform(1, 0, 0, 1, 0, 0);
        layer.clear();
        const tint = this.helperCanvas2;
        copies.forEach((copy) => {
            const rgb = copy.color;
            tint.context.setTransform(1, 0, 0, 1, 0, 0);
            tint.clear();
            tint.context.setTransform(1, 0, 0, 1, copy.dx + copy.originX, copy.dy + copy.originY);
            tint.context.drawImage(copy.canvas, 0, 0);
            tint.context.setTransform(1, 0, 0, 1, 0, 0);
            tint.context.globalCompositeOperation = 'source-in';
            tint.context.fillStyle = `rgb(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)})`;
            tint.context.fillRect(0, 0, width, height);
            tint.context.globalCompositeOperation = 'source-over';
            layer.context.drawImage(tint.canvas, 0, 0);
        });

        const masked: HelperCanvas = clipMask
            ? drawMasked(
                clipMask,
                ({context: maskContext}) => {
                    maskContext.drawImage(layer.canvas, 0, 0);
                }
            )(tint)
            : layer;

        context.setTransform(1, 0, 0, 1, 0, 0);
        context.globalAlpha = 1;
        if (!stamp) {
            context.globalCompositeOperation = 'copy';
            context.drawImage(this.cpuBase.canvas, 0, 0);
        }
        context.globalCompositeOperation = compositeOperation;
        context.globalAlpha = opacity;
        context.drawImage(masked.canvas, 0, 0);
        context.globalAlpha = 1;
    };

    private ensureFlat = (width: number, height: number, size: number) => {
        const pattern = this.patternService.storeService.getState().patterns[this.patternService.patternId];
        const repeating = pattern.repeating
        if (!repeating) return
        const grid = repeating.params.typeParams[ERepeatsType.FlatGrid];
        const pad = Math.ceil(Math.max(size, 1) * 16 + 8);
        const originX = -grid.xOut * (width / grid.xd) - pad;
        const originY = -grid.yOut * (height / grid.yd) - pad;
        const key = `${originX}:${originY}:${pad}:${width}:${height}`;
        if (this.flatShape && this.geomKey === key) return;
        this.originX = originX;
        this.originY = originY;
        this.geomKey = key;
        this.flatShape = createCanvas(Math.ceil(width + pad * 2), Math.ceil(height + pad * 2));
        this.painted = {};
    };
}
