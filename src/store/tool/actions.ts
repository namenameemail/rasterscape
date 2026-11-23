import {EToolType} from "./types";
import {AppDispatch, AppState, patternsService} from "../index";

export enum EToolAction {
    SET_CURRENT = "tools/set-current"
}

export const setCurrentTool = (tool: EToolType) => (dispatch: AppDispatch, getState: () => AppState) => {
    const state = getState();
    if (tool === EToolType.Brush)
        patternsService.bindTool(tool, state.brush.params.brushType);
    if (tool === EToolType.Line)
        patternsService.bindTool(tool, state.line.params.type);

    dispatch({type: EToolAction.SET_CURRENT, tool});
}
