import {handleActions} from "redux-actions";
import {Action} from "redux";
import {ECFType} from "../changeFunctions/types";

export enum ECFHighlightsAction {
    SET = "CFHighlights/set",
    SET_TYPE = "CFHighlights/set-type",
}

export interface ChangeFunctionHighlightsState {
    highlighted: string | null
    typeHighlighted: ECFType[]
}

const highlightName = (action: unknown): string | null => {
    if (typeof action !== 'object' || !action || !('cfName' in action)) return null
    return typeof action.cfName === 'string' ? action.cfName : null
}

const isCfType = (value: unknown): value is ECFType =>
    value === ECFType.WAVE || value === ECFType.FXY || value === ECFType.DEPTH

const highlightTypes = (action: unknown): ECFType[] => {
    if (typeof action !== 'object' || !action || !('cfType' in action) || !Array.isArray(action.cfType)) return []
    return action.cfType.filter(isCfType)
}

export const changeFunctionHighlightsReducer = handleActions<ChangeFunctionHighlightsState>({
    [ECFHighlightsAction.SET]: (state: ChangeFunctionHighlightsState, action) => {
        return {
            ...state,
            highlighted: highlightName(action)
        }
    },
    [ECFHighlightsAction.SET_TYPE]: (state: ChangeFunctionHighlightsState, action) => {
        return {
            ...state,
            typeHighlighted: highlightTypes(action)
        }
    },
}, {
    highlighted: null,
    typeHighlighted: [],
});

export interface CFHighlightSetAction extends Action {
    cfName?: string
}
export const setCFHighlights = (cfName?: string): CFHighlightSetAction => ({
    type: ECFHighlightsAction.SET,
    cfName
})


export interface CFTypeHighlightSetAction extends Action {
    cfType?: ECFType[]
}
export const setCFTypeHighlights = (cfType?: ECFType[]): CFTypeHighlightSetAction => ({
    type: ECFHighlightsAction.SET_TYPE,
    cfType
})