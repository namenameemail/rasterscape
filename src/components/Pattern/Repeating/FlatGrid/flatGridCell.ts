import {RepeatsFlatGridParams} from "../../../../store/patterns/repeating/types";

export type FlatGridCellName = 'xd' | 'yd' | 'xOut' | 'yOut'
export type FlatGridCell = number | null

export const flatGridCell = (params: RepeatsFlatGridParams | null, name: FlatGridCellName): FlatGridCell => {
    if (!params) return null
    if (name === 'xd') return params.xd
    if (name === 'yd') return params.yd
    if (name === 'xOut') return params.xOut
    return params.yOut
}

export const withFlatNumber = (params: RepeatsFlatGridParams, name: string, value: number): RepeatsFlatGridParams | null => {
    if (name === 'xd') return {...params, xd: value}
    if (name === 'yd') return {...params, yd: value}
    if (name === 'xOut') return {...params, xOut: value}
    if (name === 'yOut') return {...params, yOut: value}
    return null
}
