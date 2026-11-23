import {handleActions} from "redux-actions";
import {EChangingAction} from "./actions";
import {ChangingMode} from "./types";
import {isEnum} from "../../components/Tools/isEnum";

const isChangingMode = (action: unknown): action is {mode: ChangingMode} =>
    typeof action === 'object' && !!action && 'mode' in action && isEnum(action.mode, ChangingMode)

export interface ChangingState {
    isChanging: boolean
    mode: ChangingMode
}

export const changingReducer = handleActions<ChangingState>({
    [EChangingAction.START]: (state: ChangingState) => ({
        ...state,
        isChanging: true
    }),
    [EChangingAction.STOP]: (state: ChangingState) => ({
        ...state,
        isChanging: false
    }),
    [EChangingAction.SET_MODE]: (state: ChangingState, action) => {
        if (!isChangingMode(action)) return state
        return {
            ...state,
            mode: action.mode
        }
    },
}, {
    isChanging: false,
    mode: ChangingMode.Auto
});
