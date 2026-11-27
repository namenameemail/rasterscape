import * as React from "react";
import {createVector, Vector} from "../../../../utils/vector";
import {
    BezierPoints,
    CrossSVGProps,
    LineProps,
    RectCenterProps,
    RectProps,
} from "../../../_shared/SVG/_utils";
import {GRID_DOT_LINE_WIDTH, HH, MIN_WIDTH_DOT, O, WW} from "./bezierGridRepeatsDrag";

type BezierGridRepeatCord = {
    origin: Vector
    center: Vector
    i: number
    j: number
    out: boolean
    active: boolean
}

export const BezierGridRepeatsGrid = ({
    CrossSVG,
    Line,
    Rect,
    RectCenterSVG,
    i0,
    j0,
    handleChangeXdStart,
    handleChangeYdStart,
    cords,
    value,
    handleItemDown,
    handleItemEnter,
}: {
    CrossSVG: React.FC<CrossSVGProps>
    Line: React.FC<LineProps>
    Rect: React.FC<RectProps>
    RectCenterSVG: React.FC<RectCenterProps>
    i0: number
    j0: number
    handleChangeXdStart: (e: React.MouseEvent) => void
    handleChangeYdStart: (e: React.MouseEvent) => void
    cords: BezierGridRepeatCord[]
    value: BezierPoints
    handleItemDown: (e: React.MouseEvent) => void
    handleItemEnter: (e: React.MouseEvent) => void
}) => {
        return (<>
            {/*<Rect*/}
            {/*    start={createVector(Math.min(i0, ilast), Math.min(j0, jlast))}*/}
            {/*    size={createVector(Math.abs(ilast - i0), Math.abs(jlast - j0))}*/}
            {/*    strokeWidth={0.4}*/}
            {/*    minStrokeWidth={0.3}*/}
            {/*    strokeDasharray={2}*/}
            {/*    strokeDashoffset={2}*/}
            {/*    stroke={'white'}*/}
            {/*    fill={'transparent'}*/}
            {/*    pointerEvents="none"*/}
            {/*/>*/}
            <CrossSVG
                position={createVector(i0, j0)} size={300}
                strokeWidth={0.3}
                minStrokeWidth={0.2}
                strokeDasharray={2}
                strokeDashoffset={2}
                stroke={'white'}
                pointerEvents="none"
            />
            {/*<CrossSVG*/}
            {/*    position={createVector(ilast, jlast)} size={300}*/}
            {/*    strokeWidth={0.5}*/}
            {/*    minStrokeWidth={0.3}*/}
            {/*    strokeDasharray={2}*/}
            {/*    strokeDashoffset={2}*/}
            {/*    stroke={'white'}*/}
            {/*    pointerEvents="none"*/}
            {/*/>*/}
            <Line
                start={createVector(i0, j0 -150)}
                finish={createVector(i0, j0 + 150)}
                strokeWidth={10}
                stroke={'transparent'}
                cursor={'col-resize'}
                onMouseDown={handleChangeXdStart}
            />
            <Line
                start={createVector(i0 -150, j0)}
                finish={createVector(i0+ 150, j0 )}
                strokeWidth={10}
                stroke={'transparent'}
                onMouseDown={handleChangeYdStart}
                cursor={'row-resize'}
            />
            {/*<Line*/}
            {/*    start={createVector(ilast, jlast -150)}*/}
            {/*    finish={createVector(ilast, jlast + 150)}*/}
            {/*    strokeWidth={10}*/}
            {/*    stroke={'transparent'}*/}
            {/*    cursor={'col-resize'}*/}
            {/*    onMouseDown={handleChangeXdStart}*/}
            {/*/>*/}
            {/*<Line*/}
            {/*    start={createVector(ilast -150, jlast)}*/}
            {/*    finish={createVector(ilast+ 150, jlast )}*/}
            {/*    strokeWidth={10}*/}
            {/*    stroke={'transparent'}*/}
            {/*    onMouseDown={handleChangeYdStart}*/}
            {/*    cursor={'row-resize'}*/}
            {/*/>*/}

            {/*{linesx.map(x => (*/}
            {/*    <Line*/}
            {/*        start={createVector(*/}
            {/*            x,*/}
            {/*            -200*/}
            {/*        )}*/}
            {/*        finish={createVector(*/}
            {/*            x,*/}
            {/*            200*/}
            {/*        )}*/}
            {/*        strokeWidth={0.2}*/}
            {/*        minStrokeWidth={0.1}*/}
            {/*        stroke={'white'}*/}
            {/*        pointerEvents="none"*/}
            {/*    />*/}
            {/*))}*/}
            {/*{linesy.map(y => (*/}
            {/*    <Line*/}
            {/*        start={createVector(*/}
            {/*            -200,*/}
            {/*            y,*/}
            {/*        )}*/}
            {/*        finish={createVector(*/}
            {/*            200,*/}
            {/*            y*/}
            {/*        )}*/}
            {/*        strokeWidth={0.2}*/}
            {/*        minStrokeWidth={0.1}*/}
            {/*        stroke={'white'}*/}
            {/*        pointerEvents="none"*/}
            {/*    />*/}
            {/*))}*/}

            {cords.map(({origin, center, i, j, out, active}) => (<>
                {/*{<CrossSVG*/}
                {/*    opacity={out ? 0.1 : 0.1}*/}
                {/*    position={corner}*/}
                {/*    size={30}*/}
                {/*    minSize={30}*/}
                {/*    stroke={'white'}*/}
                {/*    strokeWidth={out ? 0.8 : 0.5}*/}
                {/*    minStrokeWidth={out ? 0.8 : 0.5}*/}
                {/*    pointerEvents='none'*/}
                {/*    data={`${i}-${j}`}*/}
                {/*/>}*/}
                {active ? (<>
                    <CrossSVG
                        opacity={out ? 0.4 : 1}
                        position={center}
                        size={8}
                        minSize={6}
                        stroke={'white'}
                        strokeWidth={out ? 0.8 : 0.5}
                        minStrokeWidth={out ? 0.8 : 0.5}
                        pointerEvents='none'
                        data={`${i}-${j}`}
                    />


               </> ) : (
                   <>
                    <RectCenterSVG
                        opacity={out ? 0.3 : 1}
                        fill={'white'}
                        center={center}
                        size={createVector(
                            1.5,
                            out ? 4 : 1.5
                        )}
                        minSize={createVector(
                            0.8,
                            out ? 4 : 0.8
                        )}
                        pointerEvents="none"
                        strokeWidth={GRID_DOT_LINE_WIDTH}
                        minStrokeWidth={MIN_WIDTH_DOT}
                    />
                    </>
                )}
                <Line
                    start={origin}
                    finish={center}
                    strokeWidth={out ? 0.2 : 0.3}
                    minStrokeWidth={out ? 0.1 : 0.2}
                    stroke={'white'}
                    pointerEvents="none"
                />
                <RectCenterSVG
                    fill='transparent'
                    center={center}
                    size={createVector(10, 10)}
                    minSize={createVector(2, 2)}
                    data-id={`${i},${j}`}
                    data-i={i}
                    data-j={j}
                    // cursor={out ? 'crosshair' : 'cell'}
                    // cursor={out ? 'se-resize' : 'sw-resize'}
                    cursor={'default'}
                    onMouseDown={handleItemDown}
                    onMouseEnter={handleItemEnter}
                />
            </>))}


            {/* edges */}
            <Line
                start={createVector(
                    Math.min(value[0].x, value[3].x),
                    Math.min(value[0].y, value[3].y)
                )}
                finish={O}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke={'white'}
                pointerEvents="none"
            />
            <Line
                start={createVector(
                    Math.max(value[0].x, value[3].x),
                    Math.max(value[0].y, value[3].y)
                )}
                finish={createVector(
                    WW,
                    HH
                )}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke={'white'}
                pointerEvents="none"
            />

            <Line
                start={createVector(
                    Math.min(value[0].x, value[3].x),
                    Math.max(value[0].y, value[3].y)
                )}
                finish={createVector(
                    0,
                    HH
                )}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke={'white'}
                pointerEvents="none"
            />
            <Line
                start={createVector(
                    Math.max(value[0].x, value[3].x),
                    Math.min(value[0].y, value[3].y)
                )}
                finish={createVector(
                    WW,
                    0
                )}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke={'white'}
                pointerEvents="none"
            />


            <Rect
                start={createVector(
                    Math.min(value[0].x, value[3].x),
                    Math.min(value[0].y, value[3].y)
                )}
                size={createVector(
                    Math.max(value[0].x, value[3].x) - Math.min(value[0].x, value[3].x),
                    Math.max(value[0].y, value[3].y) - Math.min(value[0].y, value[3].y)
                )}
                strokeWidth={0.1}
                minStrokeWidth={0.1}
                stroke={'white'}
                fillOpacity={0}
                pointerEvents="none"
            />



        </>);
}
