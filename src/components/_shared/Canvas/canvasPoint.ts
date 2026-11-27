import {getOffset} from "../../../utils/offset";
import {rotate} from "../../../utils/draw";
import {RotationValue} from "../../../store/patterns/rotating/types";
import {CanvasEvent, CanvasPoint} from "./types";

export const equalCanvasPoints = (e1?: CanvasPoint | null, e2?: CanvasPoint | null) => {
    return e1?.offsetY === e2?.offsetY && e1?.offsetX === e2?.offsetX
};

export const canvasPointFromPage = (
    canvas: HTMLCanvasElement,
    width: number,
    height: number,
    rotation: RotationValue | undefined,
    e: CanvasPoint,
): CanvasPoint => {
    const offset = getOffset(canvas);
    const {top, left, box} = offset;
    const canvasCenter = {
        x: left + box.width / 2,
        y: top + box.height / 2
    };
    const rotatedE = rotate(
        canvasCenter.x, canvasCenter.y,
        e.pageX, e.pageY,
        rotation?.rotateDrawAreaElement
            ? rotation.angle
            : 0
    );

    return {
        ...e,
        offsetX: rotatedE.x - canvasCenter.x + width / 2,
        offsetY: rotatedE.y - canvasCenter.y + height / 2,
    };
};

export const toCanvasEvent = (
    e: CanvasPoint,
    pre: CanvasPoint | null,
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    drawing: boolean | undefined,
    rotation: RotationValue | undefined,
): CanvasEvent => ({
    e,
    pre: pre ?? undefined,
    ctx,
    canvas,
    drawing,
    rotation,
});
