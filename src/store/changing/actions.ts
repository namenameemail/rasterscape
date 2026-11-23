import {allToStartValue, change} from "../change/actions";
import {ChangingMode} from "./types";
import {AppDispatch, AppState} from "../index";
import {frameScheduler, FramePriority} from "../../utils/FrameScheduler";
import {profileLogger} from "../../utils/profiling/ProfileLogger";

export enum EChangingAction {
    START = "changing/start",
    STOP = "changing/stop",
    SET_MODE = "changing/set-mode"
}

let unsubscribeChanging: (() => void) | null = null;

export const startChanging = () => (dispatch: AppDispatch, getState: () => AppState) => {

    if (!unsubscribeChanging) {
        const startTime = performance.now();

        dispatch(change(0, getState().position));

        unsubscribeChanging = frameScheduler.subscribe(
            'changing',
            (time) => {
                profileLogger.time('frame.changing', () => {
                    dispatch(change(Math.abs(time - startTime), getState().position));
                });
            },
            FramePriority.Changing,
        );

        return dispatch({type: EChangingAction.START})
    }
};

export const stopChanging = () => (dispatch: AppDispatch, _getState: () => AppState) => {

    unsubscribeChanging?.();
    unsubscribeChanging = null;

    return dispatch({type: EChangingAction.STOP})
};

export const startDrawChanging = () => (dispatch: AppDispatch, getState: () => AppState) => {
    const state: AppState = getState();
    const mode = state.changing.mode;

    if (mode === ChangingMode.Auto)
        return dispatch(startChanging())

};
export const stopDrawChanging = () => (dispatch: AppDispatch, getState: () => AppState) => {
    const state: AppState = getState();
    const mode = state.changing.mode;

    if (mode === ChangingMode.Auto) {
        dispatch(allToStartValue());
        return dispatch(stopChanging())
    }
};

export const setChangingMode = (mode: ChangingMode) => (dispatch: AppDispatch, getState: () => AppState) => {

    const state: AppState = getState();
    const prevMode = state.changing.mode;

    if (prevMode === mode) return;

    if (mode === ChangingMode.Auto) {
        if (prevMode === ChangingMode.On) {
            dispatch(allToStartValue());
            dispatch(stopChanging());
        }
    } else if (mode === ChangingMode.On) {
        dispatch(startChanging());
    } else if (mode === ChangingMode.Off) {
        if (prevMode === ChangingMode.On) {
            dispatch(allToStartValue());
            dispatch(stopChanging());
        }
    }

    return dispatch({type: EChangingAction.SET_MODE, mode})
};
