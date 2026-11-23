import {EMaskAction, SetMaskParamsAction, UpdatePatternMaskAction} from "./actions";
import {PatternState} from "../pattern/types";
import {reducePattern} from "../pattern/helpers";
import {MaskParams} from "./types";

export const maskReducers = {
    [EMaskAction.SET_MASK_PARAMS]: reducePattern<SetMaskParamsAction>(
        (pattern: PatternState, action) => {
            if (!pattern.mask) return pattern
            const maskParams: MaskParams = {
                ...pattern.mask.params,
                ...action.params
            };
            return ({
                ...pattern,
                mask: pattern.mask && {
                    ...pattern.mask,
                    params: maskParams
                }
            });
        }),


    [EMaskAction.UPDATE_MASK]: reducePattern<UpdatePatternMaskAction>(
        (pattern: PatternState, _action) => ({
            ...pattern,
            // mask: {
            //     ...pattern.mask,
            //     value: {
            //         ...pattern.mask.value,
            //     }
            // },
            // history: action.noHistory ? pattern.history : (
            //     pattern.history && historyPush(pattern.history, {
            //         current: pattern.current,
            //         maskValue: pattern.mask.value
            //     })
            // )
        })),
};
