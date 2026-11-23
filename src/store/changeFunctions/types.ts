import {Action} from "redux";
import type {ParamConfig} from "../../components/_shared/Params.types";
import type {FxyParams} from "./functions/fxy";
import type {CfDepthParams} from "./functions/depth";
import type {WaveParams} from "./functions/wave";


export enum ECFType {
    WAVE = "time",
    FXY = 'xy',
    DEPTH = 'rgba',
}

export type ChangeFunctionParams = FxyParams | CfDepthParams | WaveParams

export interface ChangeFunctionPosition {
    x: number
    y: number
}

export interface ChangeFunctionPattern {
    id: string
}

export interface ChangeFunctionInput {
    params: ChangeFunctionParams
    range: [number, number]
    pattern?: ChangeFunctionPattern
    startValue: number
    time: number
    position: ChangeFunctionPosition
}

export type ChangeFunctionRun = (input: ChangeFunctionInput) => number | undefined

export interface ChangeFunctionState {
    id: string
    number: number
    type: ECFType
    params: ChangeFunctionParams
    paramsConfig?: ParamConfig[]
}

export interface ChangeFunctionConstants {
    id: string
    number: number
    type: ECFType
}

export interface AddCFAction extends Action {
    cfType: ECFType
}

export interface RemoveCFAction extends Action {
    name: string
}

export interface ChangeCFParamsAction extends Action {
    id: string
    params: ChangeFunctionParams
}

export type CfDepthAddPatternAction = Action & { id: string, patternId: string };
export type CfDepthRemovePatternAction = Action & { id: string, index: number };

export interface ChangeFunctionResult {
    value?: number
}

// export type ChangeFunction = () =>
