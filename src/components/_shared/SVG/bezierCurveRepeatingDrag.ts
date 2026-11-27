import * as React from "react";
import {DragPointEvent} from "./_utils";
import {createVector, Vector, vectorAdd, vectorMul} from "../../../utils/vector";

export const W = 210;
export const H = 140;
export const WW = 100;
export const HH = 100;
export const O = {x: 0, y: 0};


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

export const MIN_WIDTH_0 = 0.1;
export const MIN_WIDTH_DOT = 0.8;

export const FRONT_LINE_WIDTH = 0.3;
export const BACK_LINE_WIDTH = 0.2;
export const CURVE_LINE_WIDTH = 1;
export const CURVE_HELPER_LINE_WIDTH = 0.6;
export const CURVE_POINT_LINE_WIDTH = 0.8;
export const CURVE_POINT_LINE_MIN_WIDTH = 0.5;
export const GRID_DOT_LINE_WIDTH = 1;

export const SCALE_SPEED = 800;
