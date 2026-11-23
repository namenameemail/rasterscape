import {BezierPoints} from "../../../_shared/SVG/_utils";
import {Vector} from "../../../../utils/vector";
import {RepeatsBezierGridParams} from "../../../../store/patterns/repeating/types";

export type BezierGridNode = Vector | null

export const bezierGridNode = (points: BezierPoints | undefined, index: number): BezierGridNode => {
    if (!points) return null
    if (index === 0) return points[0]
    if (index === 1) return points[1]
    if (index === 2) return points[2]
    if (index === 3) return points[3]
    return null
}

export const withBezierPoint = (points: BezierPoints, index: number, next: Vector): BezierPoints | null => {
    if (index === 0) return [next, points[1], points[2], points[3]]
    if (index === 1) return [points[0], next, points[2], points[3]]
    if (index === 2) return [points[0], points[1], next, points[3]]
    if (index === 3) return [points[0], points[1], points[2], next]
    return null
}

export const withGridNumber = (params: RepeatsBezierGridParams, name: string, value: number): RepeatsBezierGridParams | null => {
    if (name === 'xd') return {...params, xd: value}
    if (name === 'yd') return {...params, yd: value}
    if (name === 'xn0') return {...params, xn0: value}
    if (name === 'yn0') return {...params, yn0: value}
    if (name === 'xn1') return {...params, xn1: value}
    if (name === 'yn1') return {...params, yn1: value}
    return null
}
