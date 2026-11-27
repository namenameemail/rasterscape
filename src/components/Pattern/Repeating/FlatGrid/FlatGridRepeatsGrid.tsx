import * as React from "react";
import {createVector, Vector} from "../../../../utils/vector";
import {LineProps} from "../../../_shared/SVG/_utils";
import {HH, WW} from "./flatGridRepeatsDrag";

export const FlatGridRepeatsGrid = ({
    Line,
    xd,
    yd,
    handleChangeXdStart,
    handleChangeYdStart,
    handleChangeXOutStart,
    handleChangeYOutStart,
    linesx,
    linesy,
    cords,
}: {
    Line: React.FC<LineProps>
    xd: number
    yd: number
    handleChangeXdStart: (e: React.MouseEvent) => void
    handleChangeYdStart: (e: React.MouseEvent) => void
    handleChangeXOutStart: (e: React.MouseEvent) => void
    handleChangeYOutStart: (e: React.MouseEvent) => void
    linesx: {x: number, center: boolean}[]
    linesy: {y: number, center: boolean}[]
    cords: {x: number, y: number, i: number, j: number, center: Vector, corner: Vector, out: boolean}[]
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
                {/*<CrossSVG*/}
                {/*    position={createVector(i0, j0)} size={300}*/}
                {/*    strokeWidth={0.3}*/}
                {/*    minStrokeWidth={0.2}*/}
                {/*    strokeDasharray={2}*/}
                {/*    strokeDashoffset={2}*/}
                {/*    stroke={'white'}*/}
                {/*    pointerEvents="none"*/}
                {/*/>*/}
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
                start={createVector(0, 0)}
                finish={createVector(0, HH)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
                cursor={'col-resize'}
                onMouseDown={handleChangeXdStart}
            />
            <Line
                start={createVector(0, 0)}
                finish={createVector(WW, 0)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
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

            <Line
                start={createVector(0, 0)}
                finish={createVector(0, HH)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
                cursor={'col-resize'}
                onMouseDown={handleChangeXdStart}
            />
            <Line
                start={createVector(0, 0)}
                finish={createVector(WW, 0)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
                onMouseDown={handleChangeYdStart}
                cursor={'row-resize'}
            />
            <Line
                start={createVector(WW, 0)}
                finish={createVector(WW, HH)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
                cursor={'e-resize'}
                onMouseDown={handleChangeXOutStart}
            />
            <Line
                start={createVector(0, HH)}
                finish={createVector(WW, HH)}
                strokeWidth={10}
                stroke={'transparent'}
                // stroke={'red'}
                onMouseDown={handleChangeYOutStart}
                cursor={'s-resize'}
            />
            {linesx.map(({x, center}) => (
                <Line
                    start={createVector(
                        x,
                        linesy[0].y
                    )}
                    finish={createVector(
                        x,
                        linesy[linesy.length - 1].y + HH / yd
                    )}
                    strokeWidth={center ? 0.7 : 0.4}
                    minStrokeWidth={center ? 0.3 : 0.2}
                    stroke={'white'}
                    pointerEvents="none"
                />
            ))}
            {linesy.map(({y, center}) => (
                <Line
                    start={createVector(
                        linesx[0].x,
                        y,
                    )}
                    finish={createVector(
                        linesx[linesx.length - 1].x + WW / xd,
                        y
                    )}
                    strokeWidth={center ? 0.7 : 0.4}
                    minStrokeWidth={center ? 0.3 : 0.2}
                    stroke={'white'}
                    pointerEvents="none"
                />
            ))}

            {cords.map(() => (<>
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
                {/*<CrossSVG*/}
                {/*    opacity={out ? 0.4 : 1}*/}
                {/*    position={center}*/}
                {/*    size={8}*/}
                {/*    minSize={6}*/}
                {/*    stroke={'white'}*/}
                {/*    strokeWidth={out ? 0.8 : 0.5}*/}
                {/*    minStrokeWidth={out ? 0.8 : 0.5}*/}
                {/*    pointerEvents='none'*/}
                {/*    data={`${i}-${j}`}*/}
                {/*/>*/}
               {/* {active ? (<>*/}
               {/*     <CrossSVG*/}
               {/*         opacity={out ? 0.4 : 1}*/}
               {/*         position={center}*/}
               {/*         size={8}*/}
               {/*         minSize={6}*/}
               {/*         stroke={'white'}*/}
               {/*         strokeWidth={out ? 0.8 : 0.5}*/}
               {/*         minStrokeWidth={out ? 0.8 : 0.5}*/}
               {/*         pointerEvents='none'*/}
               {/*         data={`${i}-${j}`}*/}
               {/*     />*/}


               {/*</> ) : (*/}
               {/*    <>*/}
               {/*     <RectCenterSVG*/}
               {/*         opacity={out ? 0.3 : 1}*/}
               {/*         fill={'white'}*/}
               {/*         center={center}*/}
               {/*         size={createVector(*/}
               {/*             1.5,*/}
               {/*             out ? 4 : 1.5*/}
               {/*         )}*/}
               {/*         minSize={createVector(*/}
               {/*             0.8,*/}
               {/*             out ? 4 : 0.8*/}
               {/*         )}*/}
               {/*         pointerEvents="none"*/}
               {/*         strokeWidth={GRID_DOT_LINE_WIDTH}*/}
               {/*         minStrokeWidth={MIN_WIDTH_DOT}*/}
               {/*     />*/}
               {/*     </>*/}
               {/* )}*/}

                {/*<RectCenterSVG*/}
                {/*    fill='transparent'*/}
                {/*    center={center}*/}
                {/*    size={createVector(10, 10)}*/}
                {/*    minSize={createVector(2, 2)}*/}
                {/*    data-id={`${i},${j}`}*/}
                {/*    data-i={i}*/}
                {/*    data-j={j}*/}
                {/*    // cursor={out ? 'crosshair' : 'cell'}*/}
                {/*    // cursor={out ? 'se-resize' : 'sw-resize'}*/}
                {/*    cursor={'default'}*/}
                {/*    onMouseDown={handleItemDown}*/}
                {/*    onMouseEnter={handleItemEnter}*/}
                {/*/>*/}
            </>))}




        </>);
}
