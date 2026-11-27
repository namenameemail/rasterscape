import * as React from "react";
import "../styles.scss";
import {SVG} from "../../../_shared/SVG";
import {
    crossSelectData,
    dataNumber,
    LineProps,
    lineSVG,
    RectProps,
    rectSVG,
} from "../../../_shared/SVG/_utils";
import {
    createVector,
    Vector,
} from "../../../../utils/vector";
import {RepeatsFlatGridParams} from "../../../../store/patterns/repeating/types";
import {FlatGridRepeatsGrid} from "./FlatGridRepeatsGrid";
import {
    GRID_OFFSET,
    H,
    HH,
    SCALE_SPEED,
    useDragPoint,
    W,
    WW,
} from "./flatGridRepeatsDrag";

export interface CrossSelectData {
    xn0?: number;
    yn0?: number;
    xn1?: number;
    yn1?: number;
}

export interface FlatCurveRepeatingProps {
    onParamChange(param: keyof RepeatsFlatGridParams, value: any): void
    onCrossSelect(data: CrossSelectData): void

    xd: number
    yd: number
    xOut: number
    yOut: number

    float?: boolean
}

export const FlatGridRepeatsSVGUI: React.FC<FlatCurveRepeatingProps> = (props) => {

    const {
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
    }, [containerRef.current, handleScaleChange]);


    const [offset] = React.useState(createVector(W / 2, H / 2));
    const [start, setStart] = React.useState(createVector(-WW / 2, -HH / 2));


    const Rect = React.useMemo<React.FC<RectProps>>(() => {
        return rectSVG(start, scale, offset);
    }, [scale, offset, start]);

    const Line = React.useMemo<React.FC<LineProps>>(() => {
        return lineSVG(start, scale, offset);
    }, [scale, offset, start]);

    const {xd, yd, xOut, yOut} = props;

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

    const i0 = WW / xd / 2;
    const j0 = HH / yd / 2;

    const handleXdChange = React.useCallback((v: Vector) => {
        onParamChange('xd', float ? v.x : Math.max(1, Math.round(v.x)));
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



    const handleXOutChange = React.useCallback((v: Vector) => {
        onParamChange('xOut', Math.max(0, float ? v.x : Math.round(v.x)));
    }, [onParamChange, float]);
    const startChangeXOut = useDragPoint(handleXOutChange, scale * 100);
    const handleChangeXOutStart = React.useCallback((e: React.MouseEvent) => {
        startChangeXOut(e, createVector(xOut, 0));
    }, [startChangeXOut, xOut]);

    const handleYOutChange = React.useCallback((v: Vector) => {
        onParamChange(
            'yOut', Math.max(0, float ? v.y : Math.round(v.y))
        );
    }, [onParamChange, float]);
    const startChangeYOut = useDragPoint(handleYOutChange, scale * 100);
    const handleChangeYOutStart = React.useCallback((e: React.MouseEvent) => {
        startChangeYOut(e, createVector(0, yOut));
    }, [startChangeYOut, yOut]);

    const grid = React.useMemo(() => {

        const cords: {x: number, y: number, i: number, j: number, center: Vector, corner: Vector, out: boolean}[] = [];
        const linesx: {x: number, center: boolean}[] = [];
        const linesy: {y: number, center: boolean}[] = [];

        let i,j;
        for (i = -xOut; i < xd + xOut; i++) {
            const ai = WW / xd * (i + 0.5);
            const ci = WW / xd * (i);
            // !(i < 0 || i > xd) &&
            linesx.push({
                x: ci + GRID_OFFSET,
                center: i===0
            });
            for (j = -yOut; j < yd + yOut; j++) {

                const aj = HH / yd * (j + 0.5);
                const cj = WW / yd * (j);

                // !(j < 0 || j > yd) &&
                (i === -xOut) && linesy.push({
                    y: cj + GRID_OFFSET,
                    center: j===0
                });

                cords.push({
                    x: ai,
                    y: aj,
                    i,
                    j,
                    center: createVector(ai, aj),
                    corner: createVector(ci, cj),
                    out: i < 0 || i > xd || j < 0 || j > yd,
                    // active: i >= -xn0 && i <= xn1 && j >= -yn0 && j <= yn1
                });
            }
        }
        // i = Math.ceil(xd + xOut);
        // j = Math.ceil(yd + yOut);
        //
        // if (i !== xd + xOut) {
        //     const ci = WW / xd * (i);
        //     // !(i < 0 || i > xd) &&
        //     linesx.push({
        //         x: ci + GRID_OFFSET,
        //         center: i===0
        //     });
        // }
        // if (j !== yd + yOut) {
        //     const cj = WW / yd * (j);
        //
        //     // !(j < 0 || j > yd) &&
        //     (i === -xOut) && linesy.push({
        //         y: cj + GRID_OFFSET,
        //         center: j===0
        //     });
        // }



            // const crossesOffset = createVector(1 / (2 * xd), 1 / (2 * yd));
            // const crossesOffsetZero = createVector(0,0);
            //
            // for (let i = -xn0 - 1; i < Math.max(xd, xn1 + 1) + 1; i++) {
            //     const ai0 = i / xd + crossesOffset.x;
            //     const ai = curve.get(ai0);
            //     const ci = curve.get(i / xd + crossesOffsetZero.x);
            //
            //     !(i < 0 || i > xd) && linesx.push(ci.x);
            //
            //     for (let j = -yn0 - 1; j < Math.max(yd, yn1 + 1) + 1; j++) {
            //
            //         const aj0 = j / yd + crossesOffset.y;
            //         const aj = curve.get(aj0);
            //         const cj = curve.get(j / yd + crossesOffsetZero.y);
            //
            //         !(j < 0 || j > yd) && (i === (-xn0 - 1)) && linesy.push(cj.y);
            //
            //         cords.push({
            //             origin: createVector(ai0 * 100, aj0 * 100),
            //             center: createVector(ai.x, aj.y),
            //             corner: createVector(ci.x, cj.y),
            //             x: ai.x,
            //             y: aj.y,
            //             cx: ci.x,
            //             cy: cj.y,
            //             i,
            //             j,
            //             ai0,
            //             aj0,
            //             out: i < 0 || i > xd || j < 0 || j > yd,
            //             active: i >= -xn0 && i <= xn1 && j >= -yn0 && j <= yn1
            //         });
            //     }
            // }


        return (
            <FlatGridRepeatsGrid
                Line={Line}
                xd={xd}
                yd={yd}
                handleChangeXdStart={handleChangeXdStart}
                handleChangeYdStart={handleChangeYdStart}
                handleChangeXOutStart={handleChangeXOutStart}
                handleChangeYOutStart={handleChangeYOutStart}
                linesx={linesx}
                linesy={linesy}
                cords={cords}
            />
        );
    }, [Line, Rect, xd, yd, xOut, yOut, i0, j0, handleItemEnter, handleItemDown]);

    // BORDER OF CANVAS
    const border = React.useMemo(() => {
        return (
            <Rect
                start={createVector(0, 0)}
                size={createVector(WW, HH)}
                // strokeWidth={BACK_LINE_WIDTH}
                // minStrokeWidth={MIN_WIDTH_0}
                strokeWidth={0.7}
                minStrokeWidth={0.4}
                stroke="rgba(255,255,255,0.8)"
                fill="rgba(255,255,255,0)"
                // fill="rgba(255,255,255,0.1)"
                pointerEvents="none"
            />
        );
    }, [Rect]);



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
    }, [start]);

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


                {grid}
            </SVG>
        </div>
    );
}
