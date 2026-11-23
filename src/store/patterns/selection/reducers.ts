import {ESelectionAction, UpdatePatternSelectionAction} from "./actions";
import {reducePattern} from "../pattern/helpers";

export const selectionReducers = {
    [ESelectionAction.UPDATE_SELECTION]: reducePattern<UpdatePatternSelectionAction>(
        (pattern, action) => {
            if (!pattern.selection) return pattern
            return ({
                ...pattern,
                selection: {
                    ...pattern.selection,
                    value: {
                        segments: action.value,
                        bBox: action.bBox
                    }
                }
            })
        }),
};
