import * as React from "react";
import {useCallback, useEffect, useRef, useState} from "react";
import {InputText, InputTextImperativeHandlers} from "../../_shared/inputs/InputText";
import keyboardjs from "keyboardjs";
import classNames from "classnames";
import './KeyInput.scss';
import {HotkeyControlType} from "../../../store/hotkeys/types";

export interface KeyInputProps {
    name: any
    highlighted?: boolean
    value?: string | null
    controlType: HotkeyControlType
    onChange: (name: any, key: string | null, code: string | null) => void

    isOnRelease?: boolean
    onIsOnReleaseChange?: (name: any, isOnRelease: boolean) => void

    onBlur?(e: React.FocusEvent | undefined, name: any, value: string | null | undefined): void

    onFocus?(e: React.FocusEvent | undefined, name: any, value: string | null | undefined): void

    onMouseEnter?(e: React.MouseEvent): void

    onMouseMove?(e: React.MouseEvent): void

    onMouseLeave?(e: React.MouseEvent): void

    autofocus?: boolean
    autoblur?: boolean
}


const isValidNewKeyEvent = (e: KeyboardEvent) => {

    return !e.altKey && !e.ctrlKey && [
        'Key',
        'Digit',
        'BracketRight',
        'BracketLeft',
        'Backslash',
        'IntlBackslash',
        'Slash',
        'Minus',
        'Equal',
        'Quote',
        'Backquote',
        'Semicolon'
    ].some((code) => e.code.indexOf(code) === 0);
};

const isDeleteKeyEvent = (e: keyboardjs.KeyEvent) => {
    return [
        'Backspace',
    ].some((code) => e.code.indexOf(code) === 0);
};
const isCancelKeyEvent = (e: keyboardjs.KeyEvent) => {

    return [
        'Enter',
        'Esc',
    ].some((code) => e.code.indexOf(code) === 0);
};
const isOnReleasePropertyChangeEvent = (e: keyboardjs.KeyEvent) => {
    return e.altKey && e.code === 'KeyI';
};

export const KeyInput: React.FC<KeyInputProps> = (props) => {

    const inputRef = useRef<InputTextImperativeHandlers>(null);

    const {
        name, value, highlighted,
        onChange,
        onMouseEnter, onMouseMove, onMouseLeave,
        onBlur, onFocus,
        autoblur, autofocus,
        isOnRelease, onIsOnReleaseChange,
        controlType,
    } = props;

    const [inputValue, setInputValue] = useState(value);
    const [binded, setBinded] = useState<boolean>();

    const dispatchChange = useCallback((newKey: string | null, newCode: string | null) => {
        onChange?.(name, newKey, newCode);
    }, [onChange, name]);

    const dispatchIsOnReleaseChange = useCallback(() => {
        onIsOnReleaseChange?.(name, !isOnRelease);
    }, [onIsOnReleaseChange, isOnRelease, name]);

    const handleChange = useCallback((e?: keyboardjs.KeyEvent) => {
        if (!e) return

        if (isValidNewKeyEvent(e)) {
            const key = e.key;
            const code = e.pressedKeys[e.pressedKeys.length - 1] ?? null;

            setInputValue(key);
            dispatchChange(key, code);
        }

        if (isDeleteKeyEvent(e)) {
            setInputValue('');
            dispatchChange(null, null);
        }

        if (isCancelKeyEvent(e)) {
            inputRef.current?.blur();
        }

        if (isOnReleasePropertyChangeEvent(e) && controlType !== HotkeyControlType.Number) {
            dispatchIsOnReleaseChange();
        }

    }, [inputRef, dispatchChange, dispatchIsOnReleaseChange]);


    const handleFocus = useCallback((e?: React.FocusEvent) => {
        onFocus?.(e, name, inputValue);

        setBinded(true);
    }, [name, onFocus, handleChange, inputValue]);

    const handleBlur = useCallback((e?: React.FocusEvent) => {
        onBlur?.(e, name, inputValue);

        setBinded(false)
    }, [handleChange, name, onBlur, inputValue]);

    useEffect(() => {
        if (binded) {
            keyboardjs.bind("", handleChange);
        }
        return () => {
            if (binded) {
                keyboardjs.unbind("", handleChange);
            }
        }
    }, [binded, handleChange]);

    const handleMouseEnter = useCallback((e: React.MouseEvent) => {
        if (autofocus)
            inputRef.current?.focus();

        onMouseEnter?.(e);

    }, [onMouseEnter, autofocus, inputRef]);

    const handleMove = useCallback((e: React.MouseEvent) => {
        const input = inputRef.current
        if (autofocus && input && document.activeElement !== input.ref)
            input.focus();

        onMouseMove?.(e);

    }, [onMouseMove, autofocus, inputRef]);

    const handleMouseLeave = useCallback((e: React.MouseEvent) => {
        if (autoblur)
            inputRef.current?.blur();

        onMouseLeave?.(e);

    }, [onMouseLeave, autoblur, inputRef]);

    return (
        <InputText
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMove}
            onMouseLeave={handleMouseLeave}

            ref={inputRef}
            className={classNames("key-input", {
                ['empty']: !value,
                ['highlighted']: highlighted,
                ['isOnRelease']: isOnRelease,
            })}
            value={value ?? ''}
            data-hotkeys
            onBlur={handleBlur}
            onFocus={handleFocus}
        />
    );
};
