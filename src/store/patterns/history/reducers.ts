import {EHistoryAction, PatternSetHistoryAction} from "./actions";
import {PatternState} from "../pattern/types";
import {reducePattern} from "../pattern/helpers";

export const historyReducers = {
    [EHistoryAction.SET_HISTORY]: reducePattern<PatternSetHistoryAction>((pattern: PatternState, action) => {
        const image = action.history.value.current.canvasImageData
        return {
            ...pattern,
            history: action.history,
            width: image?.width ?? pattern.width,
            height: image?.height ?? pattern.height,
        }
    }),
};
