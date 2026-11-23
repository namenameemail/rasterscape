import {handleActions} from "redux-actions";
import {SelectToolParams} from "./types";
import {ESelectToolAction} from "./actions";
import {EProjectsAction} from "../projects/consts";
import {ECurveType, ESelectionMode} from "./types";
import {getSelectToolParamsConfig} from "./helpers";
import {ParamConfig} from "../../components/_shared/Params.types";

export interface SelectToolState {
    params: SelectToolParams
    paramsConfig: ParamConfig[]
}

const isSelectToolParams = (value: unknown): value is SelectToolParams => {
    if (typeof value !== 'object' || !value) return false
    if (!('mode' in value) || !('autoReset' in value) || !('beta' in value) || !('tension' in value) || !('alpha' in value)) return false
    return typeof value.autoReset === 'boolean'
        && typeof value.beta === 'number'
        && typeof value.tension === 'number'
        && typeof value.alpha === 'number'
        && (value.mode === ESelectionMode.Line || value.mode === ESelectionMode.Rect || value.mode === ESelectionMode.SimplePoints || value.mode === ESelectionMode.Points)
}

export const selectToolReducer = handleActions<SelectToolState>({
    [ESelectToolAction.SET_PARAMS]: (state, action) => {
        if (!('params' in action) || !isSelectToolParams(action.params)) return state
        const params = {
            ...state.params,
            ...action.params
        };
        const paramsConfig = getSelectToolParamsConfig(params);
        return {
            paramsConfig,
            params
        }
    },
    [EProjectsAction.RESTORE_SELECT_TOOL]: (_state: SelectToolState, action: any) => action.state,
}, {
    params: {
        mode: ESelectionMode.Rect,
        curveType: ECurveType.CurveLinear,
        beta: 0,
        tension: 1,
        alpha: 1,
        autoReset: false,
    },
    paramsConfig: getSelectToolParamsConfig(),
});


