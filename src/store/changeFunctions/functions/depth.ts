import {ChangeFunctionInput, ChangeFunctionRun} from "../types";
import {isRecord} from "./_helpers";

export interface CfDepthParams {
    items: {
        id: number
        patternId: string,
        zed: number,
        zd: number,
        component: number
    }[]
}

export const isDepthParams = (value: unknown): value is CfDepthParams => {
    if (!isRecord(value) || !('items' in value)) return false
    return Array.isArray(value.items)
}

export const depthInitialParams: CfDepthParams = {
    items: [],
};

interface DepthPattern {
    id: string
    height?: number
    current?: {
        imageData?: ImageData
        height?: number
    }
}

interface DepthOuter {
    params: CfDepthParams
    range: [number, number]
    pattern?: DepthPattern
}

export const depthNumberChangeFunction = (input?: DepthOuter): ChangeFunctionRun => {
    if (!input) {
        throw new TypeError("Cannot destructure property 'params' of 'undefined' as it is undefined.")
    }
    return ({startValue}: ChangeFunctionInput) => {
            return startValue;
        };
};
