import {createSelector} from "reselect";
import {AppState} from "../index";
import {stableResult} from "../../utils/stableResult";
import {shouldCookPlatformer, shouldCookVideo} from "./cook/syncCook";

const getPatternsState = (state: AppState) => state.patterns;


export const patternHasBackgroundActivity = (state: AppState, id: string): boolean => {
    const pattern = state.patterns[id];
    if (!pattern) {
        return false;
    }

    return !!(
        shouldCookVideo(state, id) ||
        shouldCookPlatformer(state, id) ||
        pattern.room?.value?.connected ||
        pattern.demonstration?.value?.enabled
    );
};

const samePatternItems = (
    prev: {id: string, width: number, height: number}[],
    next: {id: string, width: number, height: number}[],
) => prev.length === next.length && prev.every((item, index) => {
    const other = next[index]
    return item.id === other.id && item.width === other.width && item.height === other.height
})

const keepPatternItems = stableResult(samePatternItems)

export const getPatternsSelectItems = createSelector(
    [getPatternsState],
    patterns => keepPatternItems(Object.values(patterns).map((pattern) => {
        const {id, width, height} = pattern;
        return {
            width, height,
            id
        }
    })));
