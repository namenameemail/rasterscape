import * as React from "react";
import {DragPointEvent} from "../../../_shared/SVG/_utils";
import {createVector, Vector, vectorAdd, vectorMul} from "../../../../utils/vector";

export const W = 210;
export const H = 140;
export const WW = 100;
export const HH = 100;
type UseMoveHandler = (vec: Vector, e: MouseEvent) => void;

const useMove = (
    onMove: UseMoveHandler,
    onUp?: UseMoveHandler,
) => {
    const [startPoint, setStartPoint] = React.useState<Vector | null>(null);

    React.useEffect(() => {
        if (startPoint) {

            const moveHandler = (e: MouseEvent) => {
                onMove(createVector(e.pageX - startPoint.x, e.pageY - startPoint.y), e);
            };

            const upHandler = (e: MouseEvent) => {
                onUp?.(createVector(e.pageX - startPoint.x, e.pageY - startPoint.y), e);
                setStartPoint(null);
                document.removeEventListener('mouseup', upHandler);
            };

            document.addEventListener('mousemove', moveHandler);
            document.addEventListener('mouseup', upHandler);
            return () => {
                document.removeEventListener('mousemove', moveHandler);
            };
        }
    }, [startPoint, onMove, onUp]);

    const startMove = React.useCallback((e: DragPointEvent) => {
        setStartPoint({x: e.pageX, y: e.pageY});
    }, []);

    return startMove;
};

type UseDragHandler = (vec: Vector, e: MouseEvent) => void;
type UseDragUpHandler = (e: Vector) => void;


export const useDragPoint = (
    onChange: UseDragHandler,
    scale: number,
    onUp?: UseDragUpHandler,
) => {
    const [startValue, setStartValue] = React.useState<Vector | null>(null);

    const movePointHandler = React.useCallback((vec: Vector, e: MouseEvent) => {
        if (!startValue) return
        onChange(vectorAdd(startValue, vectorMul(vec, 1 / scale)), e);
    }, [startValue, onChange, scale]);

    const upPointHandler = React.useCallback((e: Vector) => {
        setStartValue(null);
        onUp?.(e);
    }, [onUp]);

    const startMove = useMove(
        movePointHandler,
        upPointHandler,
    );

    const startDragPoint = React.useCallback((e: DragPointEvent, value: Vector) => {
        startMove(e)

        setStartValue(value);
    }, [startMove]);

    return startDragPoint;
};

export const SCALE_SPEED = 800;

export const GRID_OFFSET = 3;
