import {handleActions} from "redux-actions";
import {ButtonHotkeyValue, HotkeyControlType, HotkeysState} from "./types";
import {EHotkeysAction} from "./consts";
import {immutableSplice} from "../../utils/array";
import {
    AutofocusAction,
    CreateHotkeyAction,
    HighlightHotkeyAction,
    HotkeyKeyAction,
    HotkeyPathAction,
    SetHotkeyKeyAction,
    SetHotkeyOnReleaseAction,
    SettingModeAction
} from "./actions";

const isObject = (action: unknown): action is Record<string, unknown> =>
    typeof action === 'object' && !!action

const isCreateHotkey = (action: unknown): action is CreateHotkeyAction =>
    isObject(action) && typeof action.path === 'string' && isObject(action.options)
    && typeof action.options.label === 'string'
    && (action.options.key === null || typeof action.options.key === 'string')
    && (action.options.code === null || typeof action.options.code === 'string')

const isHotkeyPath = (action: unknown): action is HotkeyPathAction =>
    isObject(action) && typeof action.path === 'string'

const isHotkeyKey = (action: unknown): action is HotkeyKeyAction =>
    isObject(action) && typeof action.path === 'string' && typeof action.index === 'number'

const isSetHotkeyKey = (action: unknown): action is SetHotkeyKeyAction =>
    isHotkeyKey(action)
    && ('key' in action && (action.key === null || typeof action.key === 'string'))
    && ('code' in action && (action.code === null || typeof action.code === 'string'))

const isOnRelease = (action: unknown): action is SetHotkeyOnReleaseAction =>
    isHotkeyKey(action) && 'onRelease' in action && typeof action.onRelease === 'boolean'

const isSetting = (action: unknown): action is SettingModeAction =>
    isObject(action) && typeof action.state === 'boolean'

const isHighlight = (action: unknown): action is HighlightHotkeyAction =>
    isObject(action)
    && (action.path === null || typeof action.path === 'string')
    && (action.index === null || typeof action.index === 'number')

const isFlag = (action: unknown): action is AutofocusAction =>
    isObject(action) && typeof action.value === 'boolean'

export const hotkeysReducer = handleActions<HotkeysState>({
    [EHotkeysAction.CREATE]: (state: HotkeysState, action): HotkeysState => {
        if (!isCreateHotkey(action)) return state
        const button: ButtonHotkeyValue = {
            maxKeysCount: action.options.maxKeysCount,
            keys: [{
                key: action.options.key,
                code: action.options.code,
                onRelease: false,
            }],
            path: action.path,
            controlType: action.options.controlType ?? HotkeyControlType.Button,
            label: action.options.label,
            labelData: action.options.labelData ?? [],
            labelFormatter: action.options.labelFormatter,
        }
        return {
            ...state,
            buttons: {
                ...state.buttons,
                [action.path]: button
            }
        }
    },

    [EHotkeysAction.SET_KEY]: (state: HotkeysState, action) => {
        if (!isSetHotkeyKey(action)) return state
        const {path, index, key, code} = action;
        const button = state.buttons[path];

        if (!button) return state;

        return {
            ...state,
            buttons: {
                ...state.buttons,
                [action.path]: {
                    ...button,
                    keys: immutableSplice(button.keys, index, 1, {
                        key,
                        code,
                        onRelease: button.keys[index]?.onRelease || false,
                    }),
                }
            }
        }
    },
    [EHotkeysAction.REMOVE_KEY]: (state: HotkeysState, action) => {
        if (!isHotkeyKey(action)) return state
        const {path, index} = action;
        const button = state.buttons[path];

        if (!button || !button.keys[index]) return state;

        return {
            ...state,
            buttons: {
                ...state.buttons,
                [action.path]: {
                    ...button,
                    keys: immutableSplice(button.keys, index, 1),
                }
            }
        }
    },
    [EHotkeysAction.SET_ON_RELEASE]: (state: HotkeysState, action) => {
        if (!isOnRelease(action)) return state
        const {path, index, onRelease} = action;
        const button = state.buttons[path];

        if (!button) return state;

        return {
            ...state,
            buttons: {
                ...state.buttons,
                [action.path]: {
                    ...button,
                    keys: immutableSplice(button.keys, index, 1, {
                        key: button.keys[index].key,
                        code: button.keys[index].code,
                        onRelease,
                    }),
                }
            }
        }
    },
    [EHotkeysAction.REMOVE]: (state: HotkeysState, action) => {
        if (!isHotkeyPath(action)) return state
        const buttons = {...state.buttons}
        delete buttons[action.path]
        return {
            ...state,
            buttons,
        }
    },
    [EHotkeysAction.SET_SETTING]: (state, action) => {
        if (!isSetting(action)) return state
        return {
            ...state,
            setting: action.state,
        }
    },
    [EHotkeysAction.CLEAR]: (state) => {
        return {
            ...state,
            buttons: {},
        }
    },
    [EHotkeysAction.HIGHLIGHT]: (state, action) => {
        if (!isHighlight(action)) return state
        return {
            ...state,
            highlightedPath: action.path,
            highlightedIndex: action.index,
        }
    },
    [EHotkeysAction.AUTOFOCUS]: (state, action) => {
        if (!isFlag(action)) return state
        return {
            ...state,
            autofocus: action.value,
        }
    },
    [EHotkeysAction.AUTOBLUR]: (state, action) => {
        if (!isFlag(action)) return state
        return {
            ...state,
            autoblur: action.value,
        }
    },
}, {
    buttons: {},
    setting: false,
    highlightedPath: null,
    highlightedIndex: null,
    autofocus: false,
    autoblur: false,
});