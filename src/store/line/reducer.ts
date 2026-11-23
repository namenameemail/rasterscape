import {handleActions} from "redux-actions";
import {
    ELineCapType,
    ELineJoinType,
    ELineRandomType,
    ELineType,
    LineParams,
    SetLineParamsAction,
    SetLineTypeAction
} from "./types";
import {ELineAction} from "./actions";
import {EProjectsAction} from "../projects/consts";
import {getLineParamsConfig} from "./helpers";
import {ECompositeOperation} from "../compositeOperations";
import {ParamConfig} from "../../components/_shared/Params.types";
import {isEnum} from "../../components/Tools/isEnum";

const isLineParams = (action: unknown): action is SetLineParamsAction =>
    typeof action === 'object' && !!action && 'params' in action && typeof action.params === 'object' && !!action.params

const isLineType = (action: unknown): action is SetLineTypeAction =>
    typeof action === 'object' && !!action && 'lineType' in action && isEnum(action.lineType, ELineType)

export interface LineState {
    params: LineParams
    paramsConfig: ParamConfig[]
}

export const lineReducer = handleActions<LineState>({
    [ELineAction.SET_PARAMS]: (state: LineState, action) => {
        if (!isLineParams(action)) return state
        const params = {
            ...state.params,
            ...action.params
        };
        return {
            ...state,
            params
        }
    },
    [ELineAction.SET_TYPE]: (state: LineState, action) => {
        if (!isLineType(action)) return state
        return {
            ...state,
            params: {
                ...state.params,
                type: action.lineType
            }
        }
    },
    [EProjectsAction.RESTORE_LINE]: (_state: LineState, action: any) => action.state,
}, {
    params: {
        size: 5,
        patternSize: 1,
        opacity: 1,
        type: ELineType.Solid,
        cap: ELineCapType.Butt,
        join: ELineJoinType.Bevel,
        random: ELineRandomType.OnLine,
        patternMouseCentered: false,
        patternDirection: false,
        stamp: false,
        compositeOperation: ECompositeOperation.SourceOver
    },
    paramsConfig: getLineParamsConfig()
});


