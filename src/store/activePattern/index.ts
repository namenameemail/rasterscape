import {handleActions} from "redux-actions";
import {Action} from "redux";
import {AppDispatch, AppState} from "../index";
import {syncPatternsCook} from "../patterns/cook/syncCook";

export const PATTERN_DELETE_HOLD_MS = 800;

export enum EActivePatternAction {
    SET = "active-pattern/set",
    RESET = "active-pattern/reset",
    DELETE_HOLD_START = "active-pattern/delete-hold-start",
    DELETE_HOLD_STOP = "active-pattern/delete-hold-stop",
}

export interface ActivePatternState {
    patternId: string | null
    deleteHoldPatternId: string | null
}

const isActivePattern = (action: unknown): action is SetActivePatternAction =>
    typeof action === 'object' && !!action && 'patternId' in action
    && (action.patternId === null || typeof action.patternId === 'string')

const isDeleteHold = (action: unknown): action is StartPatternDeleteHoldAction =>
    typeof action === 'object' && !!action && 'patternId' in action && typeof action.patternId === 'string'

export const activePatternReducer = handleActions<ActivePatternState>({
    [EActivePatternAction.SET]: (state, action) => {
        if (!isActivePattern(action)) return state
        return {
            ...state,
            patternId: action.patternId,
        }
    },
    [EActivePatternAction.RESET]: (state) => {
        return {
            ...state,
            patternId: null,
        }
    },
    [EActivePatternAction.DELETE_HOLD_START]: (state, action) => {
        if (!isDeleteHold(action)) return state
        return {
            ...state,
            deleteHoldPatternId: action.patternId,
        }
    },
    [EActivePatternAction.DELETE_HOLD_STOP]: (state) => {
        return {
            ...state,
            deleteHoldPatternId: null,
        }
    },
}, {
    patternId: null,
    deleteHoldPatternId: null,
});


export interface SetActivePatternAction extends Action {
    patternId: string | null
}

export interface StartPatternDeleteHoldAction extends Action {
    patternId: string
}

export interface StopPatternDeleteHoldAction extends Action {
}

export const setActivePattern = (patternId: string | null) => (dispatch: AppDispatch, getState: () => AppState) => {
    const prev = getState().activePattern.patternId;
    dispatch({type: EActivePatternAction.SET, patternId});
    syncPatternsCook(prev, patternId);
};

export const resetActivePattern = () => (dispatch: AppDispatch, getState: () => AppState) => {
    const prev = getState().activePattern.patternId;
    dispatch({type: EActivePatternAction.RESET, patternId: null});
    syncPatternsCook(prev);
};

export const startPatternDeleteHold = (patternId: string): StartPatternDeleteHoldAction => ({
    type: EActivePatternAction.DELETE_HOLD_START,
    patternId,
});

export const stopPatternDeleteHold = (): StopPatternDeleteHoldAction => ({
    type: EActivePatternAction.DELETE_HOLD_STOP,
});
