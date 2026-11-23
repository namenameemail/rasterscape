import {handleActions} from "redux-actions";

export enum EFullScreenAction {
    ON = "fullscreen/on",
    OFF = "fullscreen/off",
    SET = "fullscreen/set",
    REVERSE = "fullscreen/reverse",
}

export type FullScreenState = boolean;

const isFullScreenValue = (action: unknown): action is {value: boolean} =>
    typeof action === 'object' && !!action && 'value' in action && typeof action.value === 'boolean'

export const fullscreenReducer = handleActions<FullScreenState>({
    [EFullScreenAction.ON]: () => true,
    [EFullScreenAction.OFF]: () => false,
    [EFullScreenAction.SET]: (state, action) => isFullScreenValue(action) ? action.value : state,
    [EFullScreenAction.REVERSE]: (state) => !state,
}, false);

export const goFullScreen = () => ({
    type: EFullScreenAction.ON
});
export const setFullScreen = (value: boolean) => ({
    type: EFullScreenAction.SET, value
});
export const reverseFullScreen = () => ({
    type: EFullScreenAction.REVERSE
});