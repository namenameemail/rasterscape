import * as React from "react";
import "./ButtonHotkeyKeyInput.scss";
import {
    removeHotkey, setHotkeyKey, removeHotkeyKey, highlightHotkey, setHotkeyOnRelease,
} from "../../../store/hotkeys/actions";
import {useDispatch, useSelector} from "react-redux";
import {WithTranslation, withTranslation} from "react-i18next";
import {KeyInput} from "../simple/KeyInput";
import {memo, useCallback, useMemo} from "react";
import {
    createHotkeysKeysByPathSelector,
    getHotkeysHighlight
} from "../../../store/hotkeys/selectors";
import {HotkeyControlType, HotkeyKeyValue} from "../../../store/hotkeys/types";

// keyboardjs.bindKeyCode('KeyA', () => {
//     coordHelper.writeln('--------------------KeyA');
// });

export interface ButtonHotkeyKeyInputProps extends WithTranslation {
    path: string;
    index: number;
    value: HotkeyKeyValue;
    controlType: HotkeyControlType

    onBlur?(value: HotkeyKeyValue): void

    onFocus?(value: HotkeyKeyValue): void


    onMouseEnter?(e: React.MouseEvent): void

    onMouseMove?(e: React.MouseEvent): void

    onMouseLeave?(e: React.MouseEvent): void

    autofocus?: boolean
    autoblur?: boolean

}

export const ButtonHotkeyKeyInputComponent: React.FC<ButtonHotkeyKeyInputProps> = memo((props) => {

    const {
        controlType,
        path, index, value,
        onFocus, onBlur,
        autoblur, autofocus,
    } = props;

    const selectHotkeyKeys = useMemo(() => createHotkeysKeysByPathSelector(path), [path]);

    const [highlightedPath, highlightedIndex] = useSelector(getHotkeysHighlight);
    const keys = useSelector(selectHotkeyKeys);

    const dispatch = useDispatch();

    const handleChange = useCallback((index: number, key: string | null, code: string | null) => {
        dispatch(setHotkeyKey(path, index, key, code));
    }, [dispatch, path]);

    const handleIsOnReleaseChange = useCallback((index: number, isOnRelease: boolean) => {
        dispatch(setHotkeyOnRelease(path, index, isOnRelease));
    }, [dispatch, path]);

    const handleFocus = useCallback((_e: React.FocusEvent | undefined, index: number, _value: string | null | undefined) => {
        dispatch(highlightHotkey(path, index));

        onFocus?.(value);
    }, [dispatch, path, onFocus, value]);

    const handleBlur = useCallback((_e: React.FocusEvent | undefined, index: number) => {

        dispatch(highlightHotkey(null, null));

        if (!value.key) {
            dispatch(removeHotkeyKey(path, index))
        }

        if (keys.every(({key}) => !key)) {

            dispatch(removeHotkey(path));
        }

        onBlur?.(value);
    }, [dispatch, onBlur, path, keys, value]);

    return (
        <KeyInput
            controlType={controlType}
            isOnRelease={value.onRelease}
            onIsOnReleaseChange={handleIsOnReleaseChange}
            value={value.key}
            name={index}
            highlighted={highlightedPath === path && highlightedIndex === index}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            autoblur={autoblur}
            autofocus={autofocus}
        />
    );
});

export const ButtonHotkeyKeyInput = withTranslation('common')(ButtonHotkeyKeyInputComponent)
