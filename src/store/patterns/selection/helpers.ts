import {Segments, SelectionParams, SelectionValue} from "./types";
import {PatternState} from "../pattern/types";
import {maskInverse} from "../../../utils/canvas/helpers/imageData";
import {createCanvas} from "../../../utils/canvas/helpers/base";
import {pathDataToString} from "../../../utils/path";
import {getFunctionState} from "../../../utils/patterns/function";
import {patternsService} from "../../index";

export const getSelectionState = getFunctionState<SelectionValue, SelectionParams>({
    segments: [],
    bBox: null,
    mask: null
}, {});

export const getMaskFromSegments = (width: number, height: number, selectionValue: Segments): ImageData => {

    const {context} = createCanvas(width, height);

    const path = new Path2D(pathDataToString(selectionValue) ?? "");

    context.fillStyle = "black";
    context.fill(path);

    return context.getImageData(0, 0, width, height);

};

const drawSelectionMask = (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    pattern: PatternState,
    inverse?: boolean,
): void => {
    const patternService = patternsService.pattern[pattern.id];
    const maskCanvas = patternService.selectionService.maskCanvas;

    if (maskCanvas && !inverse) {
        context.drawImage(maskCanvas, 0, 0);
        return;
    }

    const maskImageData = maskCanvas
        ? patternService.selectionService.ensureMaskCpu()
        : getMaskFromSegments(width, height, pattern.selection?.value.segments ?? []);

    if (!maskImageData) return;

    context.putImageData(inverse ? maskInverse(maskImageData) : maskImageData, 0, 0);
};

export const getSelectedImageData = (pattern: PatternState, withMask?: boolean, inverse?: boolean): ImageData => {

    const patternService = patternsService.pattern[pattern.id];
    patternService.canvasService.buffer?.ensureCpu();
    if (withMask) {
        patternService.valuesService.updateMasked();
    }

    const canvas = patternService.canvasService.canvas
    if (!canvas) return new ImageData(Math.max(pattern.width, 1), Math.max(pattern.height, 1))
    const {width, height} = canvas

    const maskedImage = withMask
        ? patternService.valuesService.masked
        : canvas
    if (!maskedImage) return new ImageData(Math.max(width, 1), Math.max(height, 1))

    if (!inverse) {

        const bbox = patternService.selectionService.bBox || {
            width,
            height,
            x: 0,
            y: 0,
        };

        const {context} = createCanvas(width, height);

        drawSelectionMask(context, width, height, pattern);
        context.globalCompositeOperation = "source-in";
        context.drawImage(maskedImage, 0, 0, width, height);

        return context.getImageData(bbox.x, bbox.y, bbox.width, bbox.height);

    } else {
        const {context} = createCanvas(width, height);

        drawSelectionMask(context, width, height, pattern, true);
        context.globalCompositeOperation = "source-in";
        context.drawImage(maskedImage, 0, 0, width, height);

        return context.getImageData(0, 0, width, height);
    }
};
export const getSelectedMask = (pattern: PatternState): ImageData => {

    const patternService = patternsService.pattern[pattern.id];
    const canvas = patternService.canvasService.canvas
    if (!canvas) return new ImageData(0, 0)
    const {width, height} = canvas
    const bbox = patternService.selectionService.bBox
    if (!bbox) return new ImageData(0, 0)

    patternService.maskService.buffer?.ensureCpu();

    const {context} = createCanvas(width, height);

    drawSelectionMask(context, width, height, pattern);
    context.globalCompositeOperation = "source-in";

    if (pattern.config.mask) {
        const maskCanvas = patternService.maskService.canvas
        if (maskCanvas) context.drawImage(maskCanvas, 0, 0, width, height)
    } else {
        context.fillStyle = 'black';
        context.fillRect(0, 0, width, height);
    }

    try {
        return context.getImageData(bbox.x, bbox.y, bbox.width, bbox.height);
    } catch (e) {
        console.error(e);

        return new ImageData(0, 0);
    }

};
