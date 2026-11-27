import * as React from "react";
import {createVector} from "../../../utils/vector";
import {
    BezierPoints,
    CrossSVGProps,
    LineProps,
    RectCenterProps,
    RectProps,
} from "./_utils";
import {
    FRONT_LINE_WIDTH,
    GRID_DOT_LINE_WIDTH,
    HH,
    MIN_WIDTH_0,
    MIN_WIDTH_DOT,
    O,
    WW,
} from "./bezierCurveRepeatingDrag";

type BezierCurveRepeatingCord = {
    x: number
    y: number
    i: number
    j: number
    out?: boolean
    active?: boolean
}

export const BezierCurveRepeatingGrid = ({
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
    cords: BezierCurveRepeatingCord[]
    value: BezierPoints
    handleItemDown: (e: React.MouseEvent) => void
    handleItemEnter: (e: React.MouseEvent) => void
}) => {
        return (<>
            <CrossSVG
                position={createVector(i0, j0)} size={300}
                strokeWidth={0.5}
                minStrokeWidth={0.3}
                strokeDasharray={2}
                strokeDashoffset={2}
                stroke={'white'}
                pointerEvents="none"
            />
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

            {cords.map(({x, y, i, j, out, active}) => (<>
                {active ? (
                    !out && <CrossSVG
                        opacity={out ? 0.4 : 1}
                        position={createVector(x, y)}
                        size={8}
                        minSize={6}
                        stroke={'white'}
                        strokeWidth={out ? 0.8 : 0.5}
                        minStrokeWidth={out ? 0.8 : 0.5}
                        pointerEvents='none'
                        data={`${i}-${j}`}
                    />
                ) : (
                    !out && <RectCenterSVG
                        opacity={out ? 0.3 : 1}
                        fill={'white'}
                        center={createVector(
                            x,
                            y
                        )}
                        size={createVector(
                            0.8,
                            out ? 4 : 0.8
                        )}
                        minSize={createVector(
                            0.8,
                            out ? 4 : 0.8
                        )}
                        pointerEvents="none"
                        strokeWidth={GRID_DOT_LINE_WIDTH}
                        minStrokeWidth={MIN_WIDTH_DOT}
                    />
                )}
                <RectCenterSVG
                    fill='transparent'
                    center={createVector(x, y)}
                    size={createVector(10, 10)}
                    minSize={createVector(2, 2)}
                    data-id={`${i},${j}`}
                    data-i={i}
                    data-j={j}
                    // cursor={out ? 'crosshair' : 'cell'}
                    cursor={out ? 'se-resize' : 'sw-resize'}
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
                strokeWidth={FRONT_LINE_WIDTH}
                minStrokeWidth={MIN_WIDTH_0}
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
                strokeWidth={FRONT_LINE_WIDTH}
                minStrokeWidth={MIN_WIDTH_0}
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
                strokeWidth={FRONT_LINE_WIDTH}
                minStrokeWidth={MIN_WIDTH_0}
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
                strokeWidth={FRONT_LINE_WIDTH}
                minStrokeWidth={MIN_WIDTH_0}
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
                strokeWidth={FRONT_LINE_WIDTH}
                minStrokeWidth={MIN_WIDTH_0}
                stroke={'white'}
                fillOpacity={0}
                pointerEvents="none"
            />


        </>);
}
