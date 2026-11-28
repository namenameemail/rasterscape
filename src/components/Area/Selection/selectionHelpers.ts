import {
    curveBasis,
    curveBundle,
    curveCardinal,
    curveCatmullRom,
    curveLinear,
    curveMonotoneX,
    curveMonotoneY,
    curveNatural,
    curveStep,
    curveStepAfter,
    curveStepBefore,
    line,
} from "d3-shape";
import {
    EPathModeType,
    ESegType,
    getLastSlice,
    Path,
    Segment,
    stringToPathData,
} from "../../../utils/path";
import {arrayToSelectItems} from "../../../utils/utils";
import {ECurveType, ESelectionMode, SelectToolParams} from "../../../store/selectTool/types";
import {Segments} from "../../../store/patterns/selection/types";

const lineFunction = line<Segment>()
    .x(({values}) => values ? values[0] : 0)
    .y(({values}) => values ? values[1] : 0)
    .defined(({values}) => !!values);

export const HANDLER_SIZE = 5;

const canSetPathData = (el: object): el is SVGPathElement & {setPathData(path: Segment[]): void} =>
    "setPathData" in el && typeof el.setPathData === "function"

export const writePath = (el: SVGPathElement | null, path: Segment[]) => {
    if (!el || !canSetPathData(el)) return
    el.setPathData(path)
}

const pointOf = (segment?: Segment): [number, number] | undefined => {
    const values = segment?.values
    if (!values || values.length < 2) return
    return [values[0], values[1]]
}

export const firstPoint = (path: Segments): [number, number] | undefined =>
    pointOf(path.filter(({type}) => type === ESegType.M).reverse()[0])

export const curveFactory = (params: SelectToolParams) => {
    const type = params.curveType
    if (type === ECurveType.CurveBundle) return curveBundle.beta(params.beta)
    if (type === ECurveType.CurveCardinal) return curveCardinal.tension(params.tension)
    if (type === ECurveType.CurveCatmullRom) return curveCatmullRom.alpha(params.alpha)
    if (type === ECurveType.CurveBasis) return curveBasis
    if (type === ECurveType.CurveMonotoneX) return curveMonotoneX
    if (type === ECurveType.CurveMonotoneY) return curveMonotoneY
    if (type === ECurveType.CurveNatural) return curveNatural
    if (type === ECurveType.CurveStep) return curveStep
    if (type === ECurveType.CurveStepBefore) return curveStepBefore
    if (type === ECurveType.CurveStepAfter) return curveStepAfter
    return curveLinear
}

export const applyCurveLine = (
    path: Segments,
    source: Segments,
    params: SelectToolParams,
    currentSliceN: number,
) => {
    const drawn = lineFunction.curve(curveFactory(params))(getLastSlice(source))
    if (!drawn) return path
    return Path[EPathModeType.Slice](path, stringToPathData(drawn), currentSliceN)
}

export const pathStateFromValue = (value: Segments) => ({
    prevPath: value,
    path: value,
    currentSliceN: value.filter(({type}) => type === ESegType.M).length,
})

export const selectionModesSelectItems = arrayToSelectItems(
    [ESelectionMode.Rect, ESelectionMode.Line, ESelectionMode.Points]);

export const curveTypesSelectItems = arrayToSelectItems(Object.values(ECurveType), undefined, (item: string) => item[5].toLowerCase() + item.slice(6));
