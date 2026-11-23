import {Action as PayloadAction, handleActions} from "redux-actions";
import {
    AddCFAction,
    ChangeCFParamsAction,
    ChangeFunctionConstants,
    ChangeFunctionState,
    CfDepthAddPatternAction,
    CfDepthRemovePatternAction,
    ECFType,
    RemoveCFAction,
} from "./types";
import {EChangeFunctionsAction} from "./actions";
import {cfId, createCFInitialState, isChangeFunctionParams} from "./helpers";
import {isDepthParams} from "./functions/depth";
import {isRecord} from "./functions/_helpers";
import {EProjectsAction} from "../projects/consts";

export interface ChangeFunctions {
    [id: string]: ChangeFunctionState
}

export interface ChangeFunctionsConstants {
    [id: string]: ChangeFunctionConstants
}

export interface ChangeFunctionsState {
    functions: ChangeFunctions
    functionsConstants: ChangeFunctionsConstants
    namesList: string[]
}

const dropKey = <T>(source: {[id: string]: T}, key: string): {[id: string]: T} => {
    const next: {[id: string]: T} = {}
    Object.keys(source).forEach(id => {
        if (id === key) return
        const item = source[id]
        if (item !== undefined) next[id] = item
    })
    return next
}

const isEcfType = (value: unknown): value is ECFType =>
    value === ECFType.WAVE || value === ECFType.FXY || value === ECFType.DEPTH

const isAddCF = (action: PayloadAction<ChangeFunctionsState>): action is PayloadAction<ChangeFunctionsState> & AddCFAction =>
    action.type === EChangeFunctionsAction.ADD_CF && 'cfType' in action && isEcfType(action.cfType)

const isRemoveCF = (action: PayloadAction<ChangeFunctionsState>): action is PayloadAction<ChangeFunctionsState> & RemoveCFAction =>
    action.type === EChangeFunctionsAction.REMOVE_CF && 'name' in action && typeof action.name === 'string'

const isChangeParams = (action: PayloadAction<ChangeFunctionsState>): action is PayloadAction<ChangeFunctionsState> & ChangeCFParamsAction =>
    action.type === EChangeFunctionsAction.CHANGE_PARAMS
    && 'id' in action && typeof action.id === 'string'
    && 'params' in action && isChangeFunctionParams(action.params)

const isAddDepthPattern = (action: PayloadAction<ChangeFunctionsState>): action is PayloadAction<ChangeFunctionsState> & CfDepthAddPatternAction =>
    action.type === EChangeFunctionsAction.CF_DEPTH_ADD_PATTERN
    && 'id' in action && typeof action.id === 'string'
    && 'patternId' in action && typeof action.patternId === 'string'

const isRemoveDepthPattern = (action: PayloadAction<ChangeFunctionsState>): action is PayloadAction<ChangeFunctionsState> & CfDepthRemovePatternAction =>
    action.type === EChangeFunctionsAction.CF_DEPTH_REMOVE_PATTERN
    && 'id' in action && typeof action.id === 'string'
    && 'index' in action && typeof action.index === 'number'

const isSavedState = (value: unknown): value is ChangeFunctionsState =>
    isRecord(value) && isRecord(value.functions) && Array.isArray(value.namesList)

export const changeFunctionsReducer = handleActions<ChangeFunctionsState>({
    [EChangeFunctionsAction.ADD_CF]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!isAddCF(action)) return state
        const {id, number} = cfId(action.cfType, state.functions);

        return {
            functions: {
                ...state.functions,
                [id]: createCFInitialState(id, action.cfType, number),
            },
            namesList: [...Object.keys(state.functions), id],
            functionsConstants: {
                ...state.functionsConstants,
                [id]: {
                    id,
                    type: action.cfType,
                    number,
                },
            }
        }
    },
    [EChangeFunctionsAction.REMOVE_CF]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!isRemoveCF(action)) return state
        const newFunctions = dropKey(state.functions, action.name);
        const newFunctionsConstants = dropKey(state.functionsConstants, action.name);
        return {
            functions: newFunctions,
            functionsConstants: newFunctionsConstants,
            namesList: Object.keys(newFunctions)
        }
    },
    [EChangeFunctionsAction.CHANGE_PARAMS]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!isChangeParams(action)) return state
        const current = state.functions[action.id]
        if (!current) return state
        return {
            ...state,
            functions: {
                ...state.functions,
                [action.id]: {
                    ...current,
                    params: action.params
                }
            }
        }
    },
    [EChangeFunctionsAction.CF_DEPTH_ADD_PATTERN]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!isAddDepthPattern(action)) return state
        const current = state.functions[action.id]
        if (!current || !isDepthParams(current.params)) return state

        const oldItems = current.params.items;
        const id = Math.max(...oldItems.map(({id}) => id), 0) + 1;
        const newItems = [
            ...oldItems,
            {
                id,
                patternId: action.patternId,
                zd: 0,
                zed: 1,
                component: 0
            }
        ];
        if (newItems.length > 4) {
            newItems.shift();
        }
        return {
            ...state,
            functions: {
                ...state.functions,
                [action.id]: {
                    ...current,
                    params: {
                        items: newItems
                    }
                }
            }
        }
    },
    [EChangeFunctionsAction.CF_DEPTH_REMOVE_PATTERN]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!isRemoveDepthPattern(action)) return state
        const current = state.functions[action.id]
        if (!current || !isDepthParams(current.params)) return state
        const newItems = current.params.items.filter((_item, index) => index !== action.index);

        return {
            ...state,
            functions: {
                ...state.functions,
                [action.id]: {
                    ...current,
                    params: {
                        items: newItems
                    }
                }
            }
        }
    },
    [EProjectsAction.RESTORE_CHANGE_FUNCTIONS]: (state: ChangeFunctionsState, action: PayloadAction<ChangeFunctionsState>): ChangeFunctionsState => {
        if (!('state' in action) || !isSavedState(action.state)) return state
        return {
            functions: action.state.functions,
            functionsConstants: action.state.functionsConstants ?? {},
            namesList: action.state.namesList,
        }
    },
}, {
    functions: {},
    functionsConstants: {},
    namesList: [],
});
