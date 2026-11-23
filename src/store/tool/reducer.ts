import {handleActions} from "redux-actions";
import {EToolType, SetCurrentToolAction} from "./types";
import {EToolAction} from "./actions";
import {EProjectsAction} from "../projects/consts";
import {isEnum} from "../../components/Tools/isEnum";

const isCurrentTool = (action: unknown): action is SetCurrentToolAction =>
    typeof action === 'object' && !!action && 'tool' in action && isEnum(action.tool, EToolType)

export interface ToolState {
    current: EToolType
}

export const toolReducer = handleActions<ToolState>({
    [EToolAction.SET_CURRENT]: (state: ToolState, action) => {
        if (!isCurrentTool(action)) return state
        return {
            ...state,
            current: action.tool
        }
    },
    [EProjectsAction.RESTORE_TOOL]: (_state: ToolState, action: any) => action.state,
}, {
    current: EToolType.Brush
});


