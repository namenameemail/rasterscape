import {handleActions} from "redux-actions";
import {
    ChangingValue,
    SetStartValueAction,
} from "./types";
import {EChangingValuesAction} from "./actions";
import {EChangeFunctionsAction} from "../changeFunctions/actions";
import {RemoveCFAction} from "../changeFunctions/types";
import {EProjectsAction} from "../projects/consts";

export interface ChangingValuesState {
    [path: string]: ChangingValue
}

const isRange = (value: unknown): value is [number, number] =>
    Array.isArray(value) && value.length === 2 && typeof value[0] === 'number' && typeof value[1] === 'number'

const isPathAction = (action: unknown): action is {path: string, changeFunctionId?: unknown, range?: unknown, startValue?: unknown} =>
    typeof action === 'object' && !!action && 'path' in action && typeof action.path === 'string'

const isStartValue = (action: unknown): action is SetStartValueAction =>
    isPathAction(action) && 'startValue' in action && typeof action.startValue === 'number'

const isRemoveCf = (action: unknown): action is RemoveCFAction =>
    typeof action === 'object' && !!action && 'name' in action && typeof action.name === 'string'

const withoutPaths = (state: ChangingValuesState, paths: string[]): ChangingValuesState => {
    const next = {...state}
    paths.forEach(path => {
        delete next[path]
    })
    return next
}

export const changingValuesReducer = handleActions<ChangingValuesState>({
    [EChangingValuesAction.SET_VALUE_IN_CHANGING_LIST]: (state: ChangingValuesState, action) => {
        if (!isPathAction(action)) return state
        const current = state[action.path]
        const changeFunctionId = typeof action.changeFunctionId === 'string' ? action.changeFunctionId : ''
        if (!current) {
            if (!changeFunctionId || !isRange(action.range) || typeof action.startValue !== 'number') return state
            return {
                ...state,
                [action.path]: {
                    active: true,
                    path: action.path,
                    changeFunctionId,
                    range: action.range,
                    startValue: action.startValue,
                }
            }
        }
        if (changeFunctionId) {
            if (!isRange(action.range)) return state
            return {
                ...state,
                [action.path]: {
                    ...current,
                    path: action.path,
                    changeFunctionId,
                    range: action.range,
                }
            }
        }
        return withoutPaths(state, [action.path])
    },
    [EChangingValuesAction.SET_START_VALUE]: (state: ChangingValuesState, action) => {
        if (!isStartValue(action) || !state[action.path]) return state
        return {
            ...state,
            [action.path]: {
                ...state[action.path],
                startValue: action.startValue,
            }
        }
    },
    [EChangingValuesAction.ACTIVATE_VALUE_CHANGING]: (state: ChangingValuesState, action) => {
        if (!isPathAction(action) || !state[action.path]) return state
        return {
            ...state,
            [action.path]: {
                ...state[action.path],
                active: true
            }
        }
    },
    [EChangingValuesAction.DEACTIVATE_VALUE_CHANGING]: (state: ChangingValuesState, action) => {
        if (!isPathAction(action) || !state[action.path]) return state
        return {
            ...state,
            [action.path]: {
                ...state[action.path],
                active: false
            }
        }
    },
    [EChangeFunctionsAction.REMOVE_CF]: (state: ChangingValuesState, action) => {
        if (!isRemoveCf(action)) return state
        const toDelete = Object.values(state)
            .filter(({changeFunctionId, path}) => {
                return (
                    changeFunctionId === action.name
                    || (path.includes('changeFunctions.functions') && path.split('.')[2] === action.name)
                )
            })
            .map(({path}) => path);
        return withoutPaths(state, toDelete);
    },
    [EProjectsAction.RESTORE_CHANGING_VALUES]: (_state: ChangingValuesState, action: any) => action.state,
}, {});
