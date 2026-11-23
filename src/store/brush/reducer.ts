import {handleActions} from "redux-actions";
import {BrushParams, BrushPatternParams, BrushSelectParams, BrushShapeParams, EBrushShapeType, EBrushType} from "./types";
import {
    EBrushAction,
    SetBrushParamsAction,
    SetBrushTypeAction
} from "./actions";
import {EProjectsAction} from "../projects/consts";
import {ECompositeOperation} from "../compositeOperations";
import {isEnum} from "../../components/Tools/isEnum";

const isBrushTypeAction = (action: unknown): action is SetBrushTypeAction =>
    typeof action === 'object' && !!action && 'brushType' in action && isEnum(action.brushType, EBrushType)

const isBrushParamsAction = <T>(action: unknown): action is SetBrushParamsAction<T> =>
    typeof action === 'object' && !!action && 'params' in action && typeof action.params === 'object' && !!action.params

export interface BrushState {
    params: BrushParams
}

export const brushReducer = handleActions<BrushState>({
    [EBrushAction.SET_TYPE]: (state: BrushState, action) => {
        if (!isBrushTypeAction(action)) return state
        const params = {
            ...state.params,
            brushType: action.brushType,
        };
        return {
            ...state,
            params,
        }
    },
    [EBrushAction.SET_PATTERN_PARAMS]: (state: BrushState, action) => {
        if (!isBrushParamsAction<BrushPatternParams>(action)) return state
        const params = {
            ...state.params,
            paramsByType: {
                ...state.params.paramsByType,
                [EBrushType.Pattern]: {
                    ...state.params.paramsByType[EBrushType.Pattern],
                    ...action.params
                }
            },
        };
        return {
            ...state,
            params,
        }
    },
    [EBrushAction.SET_FORM_PARAMS]: (state: BrushState, action) => {
        if (!isBrushParamsAction<BrushShapeParams>(action)) return state
        const params = {
            ...state.params,
            paramsByType: {
                ...state.params.paramsByType,
                [EBrushType.Shape]: {
                    ...state.params.paramsByType[EBrushType.Shape],
                    ...action.params
                }
            },
        };
        return {
            ...state,
            params,
        }
    },
    [EBrushAction.SET_SELECT_PARAMS]: (state: BrushState, action) => {
        if (!isBrushParamsAction<BrushSelectParams>(action)) return state
        const params = {
            ...state.params,
            paramsByType: {
                ...state.params.paramsByType,
                [EBrushType.Select]: {
                    ...state.params.paramsByType[EBrushType.Select],
                    ...action.params
                }
            },
        };
        return {
            ...state,
            params,
        }
    },
    [EProjectsAction.RESTORE_BRUSH]: (_state: BrushState, action: any) => action.state,
}, {
    params: {
        brushType: EBrushType.Shape,
        paramsByType: {
            [EBrushType.Shape]: {
                size: 43,
                opacity: 1,
                compositeOperation: ECompositeOperation.SourceOver,
                shapeType: EBrushShapeType.Circle,
                sides: 5,
                kink: 100,
            },
            [EBrushType.Pattern]: {
                size: 1,
                opacity: 1,
                patternId: null,
                compositeOperation: ECompositeOperation.SourceOver
            },
            [EBrushType.Select]: {
                size: 1,
                opacity: 1,
                compositeOperation: ECompositeOperation.SourceOver
            },
        },
    },
});


