import * as React from "react";
import {createVector, Vector, vectorAdd, vectorMul} from "../../../utils/vector";

export type DragPointEvent = {
    pageX: number
    pageY: number
    target: EventTarget | null
}

export const dataNumber = (target: EventTarget | null, name: string): number | null => {
    if (!(target instanceof Element)) return null
    const raw = target.getAttribute('data-' + name)
    if (raw == null) return null
    const n = +raw
    return Number.isFinite(n) ? n : null
}

export type CrossSelectData = {
    xn0?: number
    yn0?: number
    xn1?: number
    yn1?: number
}

export const crossSelectData = (i: number, j: number): CrossSelectData => {
    const data: CrossSelectData = {}
    if (i) {
        if (i < 0) data.xn0 = Math.abs(i)
        else data.xn1 = Math.abs(i)
    } else {
        data.xn0 = 0
        data.xn1 = 0
    }
    if (j) {
        if (j < 0) data.yn0 = Math.abs(j)
        else data.yn1 = Math.abs(j)
    } else {
        data.yn0 = 0
        data.yn1 = 0
    }
    return data
}

export type CubicCurve = {
    points: [Vector, Vector, Vector, Vector]
    get(t: number): Vector
}

const cubicPoint = (points: CubicCurve['points'], t: number): Vector => {
    if (t === 0) return points[0]
    if (t === 1) return points[3]
    const mt = 1 - t
    const mt2 = mt * mt
    const t2 = t * t
    const a = mt2 * mt
    const b = mt2 * t * 3
    const c = mt * t2 * 3
    const d = t * t2
    const [p0, p1, p2, p3] = points
    return {
        x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
        y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
    }
}

export const bezierCurve = (points: Vector[]): CubicCurve | null => {
    const p0 = points[0]
    const p1 = points[1]
    const p2 = points[2]
    const p3 = points[3]
    if (!p0 || !p1 || !p2 || !p3) return null
    const curvePoints: CubicCurve['points'] = [p0, p1, p2, p3]
    return {
        points: curvePoints,
        get: (t) => cubicPoint(curvePoints, t),
    }
}

const scaledStroke = (strokeWidth: string | number | undefined, minStrokeWidth: number, scale: number) =>
    Math.max(minStrokeWidth, Number(strokeWidth) * scale)


export interface CrossSVGProps {
    position: Vector
    size: number
    minSize?: number
    minStrokeWidth?: number
    angle?: number
    onMouseDown?: (e: MouseEvent, data: any) => void
    onMouseEnter?: (e: MouseEvent, data?: any) => void
    cursor?: string
    data?: any
    stroke?: string
    strokeWidth?: number
    pointerEvents?: string
    opacity?: number

    strokeDasharray?: number
    strokeDashoffset?: number
}

export const cross = (zero: Vector, scale: number, offset: Vector): React.FC<CrossSVGProps> => (props) => {
    const {
        position,
        size,
        angle,
        onMouseDown,
        onMouseEnter,
        cursor,
        data,
        strokeWidth,
        minSize,
        minStrokeWidth = 0,
        ...otherProps
    } = props;

    const _size = scale === 0 ? 0 : Math.max(minSize || 0, size * scale);

    const _strokeWidth = scaledStroke(strokeWidth, minStrokeWidth, scale);
    const _position = React.useMemo(() => {
        return vectorAdd(offset, vectorMul(vectorAdd(position, zero), scale));
    }, [position]);


    const {x, y} = _position;

    return _size ? (<>
        <line
            x1={x - _size / 2}
            y1={y}
            x2={x + _size / 2}
            y2={y}
            transform={`rotate(${-(angle || 0)} ${x} ${y})`}
            cursor={cursor}
            strokeWidth={_strokeWidth}
            {...otherProps}
        />
        <line
            x1={x}
            y1={y - _size / 2}
            x2={x}
            y2={y + _size / 2}
            transform={`rotate(${-(angle || 0)} ${x} ${y})`}
            cursor={cursor}
            strokeWidth={_strokeWidth}
            {...otherProps}
        />
    </>) : null;
};

export const rbAngle = (x: number, y: number, size: number, color?: string, angle?: number) => {
    return size ? (<>
        <line
            x1={x}
            y1={y}
            x2={x + size}
            y2={y}
            strokeWidth={1}
            stroke={color}
            transform={`rotate(${-(angle || 0)} ${x} ${y})`}
        />
        <line
            x1={x}
            y1={y}
            x2={x}
            y2={y + size}
            strokeWidth={1}
            stroke={color}
            transform={`rotate(${-(angle || 0)} ${x} ${y})`}
        />
    </>) : null;
};



export interface RectProps extends React.SVGAttributes<SVGRectElement> {
    start: Vector;
    size: Vector;
    minStrokeWidth?: number
    minSize?: number
}

export const rectSVG = (zero: Vector, scale: number, offset: Vector): React.FC<RectProps> =>
    (props) => {
        const {
            start,
            size,
            strokeWidth,
            minStrokeWidth = 0,
            ...otherProps
        } = props;

        const _strokeWidth = scaledStroke(strokeWidth, minStrokeWidth, scale);

        const _start = React.useMemo(() => {
            return vectorAdd(offset, vectorMul(vectorAdd(start, zero), scale));
        }, [start]);

        const _size = vectorMul(size, scale);
        return (
            <rect
                {...otherProps}
                strokeWidth={_strokeWidth}
                x={_start.x}
                y={_start.y}
                width={_size.x}
                height={_size.y}
            />
        )
    }
export interface SquareCenterProps extends React.SVGAttributes<SVGRectElement> {
    center: Vector;
    size: number;
    minStrokeWidth?: number
    minSize?: number
}

export const squareCenterSVG = (zero: Vector, scale: number, offset: Vector): React.FC<SquareCenterProps> =>
    (props) => {
        const {
            center,
            size,
            strokeWidth,
            minSize,
            minStrokeWidth = 0,
            ...otherProps
        } = props;

        const _strokeWidth = scaledStroke(strokeWidth, minStrokeWidth, scale);


        const _size = scale === 0 ? 0 : Math.max(minSize ?? Number.NaN, size * scale);

        const _start = React.useMemo(() => {
            return vectorAdd(vectorAdd(offset, vectorMul(vectorAdd(center, zero), scale)), -_size/2);
        }, [center, _size]);
        return (
            <rect
                {...otherProps}
                strokeWidth={_strokeWidth}
                x={_start.x}
                y={_start.y}
                width={_size}
                height={_size}
            />
        )
    }
export interface RectCenterProps extends React.SVGAttributes<SVGRectElement> {
    center: Vector;
    size: Vector;
    minStrokeWidth?: number
    minSize?: Vector;
}

export const rectCenterSVG = (zero: Vector, scale: number, offset: Vector): React.FC<RectCenterProps> =>
    (props) => {
        const {
            center,
            size,
            strokeWidth,
            minSize,
            minStrokeWidth = 0,
            ...otherProps
        } = props;

        const _strokeWidth = scaledStroke(strokeWidth, minStrokeWidth, scale);


        const _size = scale === 0
            ? createVector(0,0)
            : createVector(
                Math.max(minSize?.x || 0, size.x * scale),
                Math.max(minSize?.y || 0, size.y * scale)
            );

        const _start = React.useMemo(() => {
            return vectorAdd(vectorAdd(offset, vectorMul(vectorAdd(center, zero), scale)), vectorMul(_size, -1/2));
        }, [center, _size]);
        return (
            <rect
                {...otherProps}
                strokeWidth={_strokeWidth}
                x={_start.x}
                y={_start.y}
                width={_size.x}
                height={_size.y}
            />
        )
    }

export interface LineProps extends React.SVGAttributes<SVGLineElement> {
    start: Vector;
    finish: Vector;
    minStrokeWidth?: number
}

export const lineSVG = (zero: Vector, scale: number, offset: Vector): React.FC<LineProps> =>
    (props) => {
        const {
            start,
            finish,
            strokeWidth,
            minStrokeWidth = 0,
            ...otherProps
        } = props;
        const _strokeWidth = scaledStroke(strokeWidth, minStrokeWidth, scale);

        const _start = React.useMemo(() => {
            return vectorAdd(offset, vectorMul(vectorAdd(start, zero), scale));
        }, [start]);
        const _finish = React.useMemo(() => {
            return vectorAdd(offset, vectorMul(vectorAdd(finish, zero), scale));
        }, [finish]);


        return (
            <line
                x1={_start.x}
                y1={_start.y}
                x2={_finish.x}
                y2={_finish.y}
                strokeWidth={_strokeWidth}
                {...otherProps}
            />
        )
    }
export type BezierPoints = [Vector, Vector, Vector, Vector];

export interface BezierProps {
    points: BezierPoints;
    color: string;
    curveWidth: number;
    helperWidth: number;
}

export const bezierSVG = (zero: Vector, scale: number, offset: Vector): React.FC<BezierProps> =>
    (props) => {
        const {
            points,
            color,
        } = props;

        const _points = React.useMemo(() => {
            return points.map(point => {
                return vectorAdd(offset, vectorMul(vectorAdd(point, zero), scale));
            });
        }, [points]);

        const mainStrokeWidth = Math.max(1 * scale, 0.7);
        const secondaryStrokeWidth = Math.max(0.7 * scale, 0.3);

        return (
            <>
                <path
                    d={`M${_points[0].x} ${_points[0].y} L${_points[1].x} ${_points[1].y} `}

                    stroke="white"
                    strokeWidth={secondaryStrokeWidth}
                    pointerEvents="none"
                    fill="transparent"/>
                <path
                    d={`M${_points[2].x} ${_points[2].y} L${_points[3].x} ${_points[3].y} `}

                    stroke="white"
                    strokeWidth={secondaryStrokeWidth}
                    pointerEvents="none"
                    fill="transparent"/>
                <path
                    d={`M${_points[0].x} ${_points[0].y} C ${_points[1].x} ${_points[1].y}, ${_points[2].x} ${_points[2].y}, ${_points[3].x} ${_points[3].y}`}
                    stroke={color}
                    pointerEvents="none"
                    strokeWidth={mainStrokeWidth}
                    fill="transparent"/>
            </>
        );
    }