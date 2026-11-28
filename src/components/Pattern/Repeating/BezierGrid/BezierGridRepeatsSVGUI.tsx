import * as React from "react";
import "../styles.scss";
import {SVG} from "../../../_shared/SVG";
import {
    BezierPoints,
    BezierProps,
    bezierCurve,
    bezierSVG,
    cross,
    crossSelectData,
    CrossSVGProps,
    dataNumber,
    LineProps,
    lineSVG, RectCenterProps, rectCenterSVG,
    RectProps,
    rectSVG, SquareCenterProps, squareCenterSVG
} from "../../../_shared/SVG/_utils";
import {
    createVector,
    Vector,
} from "../../../../utils/vector";
import {RepeatsBezierGridParams} from "../../../../store/patterns/repeating/types";
import {bezierGridNode, withBezierPoint} from "./bezierGridNode";
import {BezierGridRepeatsGrid} from "./BezierGridRepeatsGrid";
import {
    CURVE_HELPER_LINE_WIDTH,
    CURVE_LINE_WIDTH,
    CURVE_POINT_LINE_MIN_WIDTH,
    CURVE_POINT_LINE_WIDTH,
    H,
    HH,
    SCALE_SPEED,
    useDragPoint,
    W,
    WW,
} from "./bezierGridRepeatsDrag";

export interface CrossSelectData {
    xn0?: number;
    yn0?: number;
    xn1?: number;
    yn1?: number;
}

export interface BezierCurveRepeatingProps {
    onChange?(points: BezierPoints): void
    onPointChange?(point: number, value: Vector): void


    onParamChange(param: keyof RepeatsBezierGridParams, value: any): void
    onCrossSelect(data: CrossSelectData): void

    xd: number
    yd: number
    xn0: number
    yn0: number
    xn1: number
    yn1: number

    value?: BezierPoints

    float?: boolean
}

export interface BezierCurveRepeatingState {
    points: BezierPoints
}

export const BezierGridRepeatsSVGUI: React.FC<BezierCurveRepeatingProps> = (props) => {

    const {
        value,
        onChange,
        onPointChange,
        onParamChange,
        onCrossSelect,
        float,
    } = props;

    const [scale, setScale] = React.useState<number>(1);

    const containerRef = React.useRef<HTMLDivElement>(null);

    const handleScaleChange = React.useCallback((e: WheelEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setScale(Math.max(0, scale + e.deltaY / SCALE_SPEED));
    }, [scale]);

    React.useEffect(() => {
        const container = containerRef.current;

        container?.addEventListener('wheel', handleScaleChange);
        return () => {
            container?.removeEventListener('wheel', handleScaleChange);
        };
    }, [handleScaleChange]);


    const [offset] = React.useState(createVector(W / 2, H / 2));
    const [start, setStart] = React.useState(createVector(-WW / 2, -HH / 2));


    // CURVE
    const curve = React.useMemo(() => {
        return value ? bezierCurve(value) : null;
    }, [value]);


    // DRAG POINT
    const [draggedPoint, setDraggedPoint] = React.useState<number>(-1);

    const handlePointChange = React.useCallback((newValue: Vector) => {
        if (!curve || curve.points.length < 4) return
        const [p0, p1, p2, p3] = curve.points
        const points: BezierPoints = [p0, p1, p2, p3]
        const next = withBezierPoint(points, draggedPoint, newValue)
        if (!next) return
        onChange?.(next);
        onPointChange?.(draggedPoint, newValue);
    }, [curve, draggedPoint, onChange, onPointChange]);

    const startPointChange = useDragPoint(handlePointChange, scale);

    const handleStartChangePoint = React.useCallback((e: React.MouseEvent) => {
        const index = dataNumber(e.target, 'index')
        if (!value || index == null) return
        const point = bezierGridNode(value, index)
        if (!point) return
        setDraggedPoint(index);
        startPointChange(e, point);
    }, [startPointChange, value]);


    const Rect = React.useMemo<React.FC<RectProps>>(() => {
        return rectSVG(start, scale, offset);
    }, [scale, offset, start]);

    const Line = React.useMemo<React.FC<LineProps>>(() => {
        return lineSVG(start, scale, offset);
    }, [scale, offset, start]);

    const BezierSVG = React.useMemo<React.FC<BezierProps>>(() => {
        return bezierSVG(start, scale, offset);
    }, [scale, offset, start]);


    const CrossSVG = React.useMemo<React.FC<CrossSVGProps>>(() => {
        return cross(start, scale, offset);
    }, [scale, offset, start]);

    const SquareSVG = React.useMemo<React.FC<SquareCenterProps>>(() => {
        return squareCenterSVG(start, scale, offset);
    }, [scale, offset, start]);
    const RectCenterSVG = React.useMemo<React.FC<RectCenterProps>>(() => {
        return rectCenterSVG(start, scale, offset);
    }, [scale, offset, start]);


    const {xd, yd, xn0, yn0, xn1, yn1} = props;

    const [changingCrosses, setChangingCrosses] = React.useState<Vector | null>(null);

    const handleChangeCross = React.useCallback((v: Vector) => {
        onCrossSelect(crossSelectData(v.x, v.y));
    }, [onCrossSelect]);

    const handleItemEnter = React.useCallback((e: React.MouseEvent) => {
        if (!changingCrosses) return
        const i = dataNumber(e.target, 'i')
        const j = dataNumber(e.target, 'j')
        if (i == null || j == null) return
        handleChangeCross(createVector(i, j));
    }, [changingCrosses, handleChangeCross]);

    const handleItemDown = React.useCallback((e: React.MouseEvent) => {
        const i = dataNumber(e.target, 'i')
        const j = dataNumber(e.target, 'j')
        if (i == null || j == null) return
        const startCross = createVector(i, j);
        setChangingCrosses(startCross);

        handleChangeCross(startCross);
        const handleMouseUp = () => {
            setChangingCrosses(null);
            document.removeEventListener('mouseup', handleMouseUp)
        };
        document.addEventListener('mouseup', handleMouseUp);
    }, [handleChangeCross]);

    const i0 = curve ? curve.get(1 / (2 * xd)).x : 0;
    const j0 = curve ? curve.get(1 / (2 * yd)).y : 0;

    const handleXdChange = React.useCallback((v: Vector) => {
        onParamChange('xd', Math.max(1, float ? v.x : Math.round(v.x)));
    }, [onParamChange, float]);
    const startChangeXd = useDragPoint(handleXdChange, scale * 10);
    const handleChangeXdStart = React.useCallback((e: React.MouseEvent) => {
        startChangeXd(e, createVector(xd, 0));
    }, [startChangeXd, xd]);

    const handleYdChange = React.useCallback((v: Vector) => {
        onParamChange(
            'yd', Math.max(1, float ? v.y : Math.round(v.y))
        );
    }, [onParamChange, float]);
    const startChangeYd = useDragPoint(handleYdChange, scale * 10);
    const handleChangeYdStart = React.useCallback((e: React.MouseEvent) => {
        startChangeYd(e, createVector(0, yd));
    }, [startChangeYd, yd]);

    const grid = React.useMemo(() => {

        if (!curve || !value) return null
        const cords = [];
        const linesx = [];
        const linesy = [];




        const crossesOffset = createVector(1 / (2 * xd), 1 / (2 * yd));
        const crossesOffsetZero = createVector(0,0);

        for (let i = -xn0 - 1; i < Math.max(xd, xn1 + 1) + 1; i++) {
            const ai0 = i / xd + crossesOffset.x;
            const ai = curve.get(ai0);
            const ci = curve.get(i / xd + crossesOffsetZero.x);

            !(i < 0 || i > xd) && linesx.push(ci.x);

            for (let j = -yn0 - 1; j < Math.max(yd, yn1 + 1) + 1; j++) {

                const aj0 = j / yd + crossesOffset.y;
                const aj = curve.get(aj0);
                const cj = curve.get(j / yd + crossesOffsetZero.y);

                !(j < 0 || j > yd) && (i === (-xn0 - 1)) && linesy.push(cj.y);

                cords.push({
                    origin: createVector(ai0 * 100, aj0 * 100),
                    center: createVector(ai.x, aj.y),
                    corner: createVector(ci.x, cj.y),
                    x: ai.x,
                    y: aj.y,
                    cx: ci.x,
                    cy: cj.y,
                    i,
                    j,
                    ai0,
                    aj0,
                    out: i < 0 || i > xd || j < 0 || j > yd,
                    active: i >= -xn0 && i <= xn1 && j >= -yn0 && j <= yn1
                });
            }
        }


        return (
            <BezierGridRepeatsGrid
                CrossSVG={CrossSVG}
                Line={Line}
                Rect={Rect}
                RectCenterSVG={RectCenterSVG}
                i0={i0}
                j0={j0}
                handleChangeXdStart={handleChangeXdStart}
                handleChangeYdStart={handleChangeYdStart}
                cords={cords}
                value={value}
                handleItemDown={handleItemDown}
                handleItemEnter={handleItemEnter}
            />
        );
    }, [Line, Rect, CrossSVG, RectCenterSVG, xd, yd, xn0, yn0, xn1, yn1, curve, i0, j0, value, handleChangeXdStart, handleChangeYdStart, handleItemEnter, handleItemDown]);

    // BORDER OF CANVAS
    const border = React.useMemo(() => {
        return (
            <Rect
                start={createVector(0, 0)}
                size={createVector(WW, HH)}
                // strokeWidth={BACK_LINE_WIDTH}
                // minStrokeWidth={MIN_WIDTH_0}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke="rgba(255,255,255,0.8)"
                fill="rgba(255,255,255,0)"
                // fill="rgba(255,255,255,0.1)"
                pointerEvents="none"
            />
        );
    }, [Rect]);

    const line = React.useMemo(() => {
        if (!value) return null
        return (
            <BezierSVG
                points={value}
                color={"#ffcd00"}

                curveWidth={CURVE_LINE_WIDTH}
                helperWidth={CURVE_HELPER_LINE_WIDTH}
            />
        )
    }, [BezierSVG, value]);

    const points = React.useMemo(() => {
        const point_w = 5;
        if (!value) return null
        return value.map(({x, y}, index) =>
            <SquareSVG
                center={createVector(
                    x,
                    y
                )}
                size={point_w}
                minSize={3}
                strokeWidth={CURVE_POINT_LINE_WIDTH}
                minStrokeWidth={CURVE_POINT_LINE_MIN_WIDTH}
                className={'bezier-point'}
                data-index={index}
                onMouseDown={handleStartChangePoint}
                stroke="white"
                fill="black"
            />
        );
    }, [SquareSVG, value, handleStartChangePoint]);

    const handleOffsetChange = React.useCallback((v: Vector) => {
        setStart(v)
    }, []);

    const [offsetChanging, setOffsetChanging] = React.useState<boolean>(false);
    const handleOffsetChangeEnd = React.useCallback(() => {
        setOffsetChanging(false);
    }, []);

    const startOffsetChange = useDragPoint(handleOffsetChange, scale, handleOffsetChangeEnd);

    const handleOffsetHandlerDown = React.useCallback((e: React.MouseEvent) => {
        startOffsetChange(e, start);
        setOffsetChanging(true);
    }, [start, startOffsetChange]);

    const resetOffsetAndScale = React.useCallback(() => {
        setScale(1);
        setStart(createVector(-WW / 2, -HH / 2));
    }, []);
    const offsetHandler = React.useMemo(() => {
        return (
            <rect
                x={0}
                y={0}
                width={W}
                height={H}
                fill="transparent"
                cursor={offsetChanging ? 'grabbing' : 'grab'}
                onMouseDown={handleOffsetHandlerDown}
                onDoubleClick={resetOffsetAndScale}
            />
        );
    }, [handleOffsetHandlerDown, resetOffsetAndScale, offsetChanging]);


    return (
        <div
            className={"grid-bezier-curve"}
            ref={containerRef}
        >

            <SVG
                className={"grid-bezier-curve-markers"}
                width={W}
                height={H}
            >

                {offsetHandler}
                {border}


                {line}

                {grid}

                {points}
            </SVG>
        </div>
    );
}
