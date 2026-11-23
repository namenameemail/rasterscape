import {handleActions} from "redux-actions";
import {createPatternInitialState} from "./helpers";
import {AddPatternAction, ReplaceAllPatternsAction,} from "./pattern/types";
import {PatternsState} from "./types";
import {patternReducers} from "./pattern/reducers";
import {historyReducers} from "./history/reducers";
import {maskReducers} from "./mask/reducers";
import {importReducers} from "./import/reducers";
import {repeatingReducers} from "./repeating/reducers";
import {rotatingReducers} from "./rotating/reducers";
import {selectionReducers} from "./selection/reducers";
import {storeReducers} from "./store/reducers";
import {videoReducers} from "./video/reducers";
import {roomReducers} from "./room/reducers";
import {blurReducers} from "./blur/reducers";
import {demonstrationReducers} from "./demonstration/reducers";
import {platformerReducers} from "./platformer/reducers";
import {EPatternsAction} from "./consts";

const isPatternIdAction = (action: unknown): action is AddPatternAction =>
    typeof action === 'object' && !!action && 'id' in action && typeof action.id === 'string'

const isReplacePatterns = (action: unknown): action is ReplaceAllPatternsAction =>
    typeof action === 'object' && !!action && 'patterns' in action
    && typeof action.patterns === 'object' && !!action.patterns

export const patternsReducer = handleActions<PatternsState>({
    [EPatternsAction.ADD_PATTERN]: (state, action) => {
        if (!isPatternIdAction(action)) return state
        return {
            ...state,
            [action.id]: createPatternInitialState(action.id, action.config, action.params)
        }
    },
    [EPatternsAction.REMOVE_PATTERN]: (state, action) => {
        if (!isPatternIdAction(action)) return state
        const next = {...state}
        delete next[action.id]
        return next
    },

    [EPatternsAction.REPLACE_ALL]: (state, action) =>
        isReplacePatterns(action) ? action.patterns : state,

    ...patternReducers,
    ...demonstrationReducers,
    ...historyReducers,
    ...maskReducers,
    ...selectionReducers,
    ...importReducers,
    ...repeatingReducers,
    ...rotatingReducers,
    ...videoReducers,
    ...storeReducers,
    ...roomReducers,
    ...blurReducers,
    ...platformerReducers,
}, {});


