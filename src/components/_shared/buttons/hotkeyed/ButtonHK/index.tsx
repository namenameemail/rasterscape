import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../../../store";
import {highlightHotkey} from "../../../../../store/hotkeys/actions";
import {ButtonSelect, type ButtonSelectEventData, type ButtonSelectProps} from "bbuutoonnss";
import classNames from "classnames";
import {ButtonHotkeyTrigger} from "../../../../Hotkeys/ButtonHotkeyInputs/ButtonHotkeyTrigger";
import './styles.scss';
import {HKLabelProps} from "../types";
import {ButtonHotkeyInputs} from "../../../../Hotkeys/ButtonHotkeyInputs/ButtonHotkeyInputs";
import {useRef} from "react";
import {HotkeyControlType} from "../../../../../store/hotkeys/types";
import keyboardjs from "keyboardjs";

export interface ButtonHKStateProps {
    isHotkeyed: boolean
    settingMode: boolean
    highlightedPath: string | null
    autofocus?: boolean
    autoblur?: boolean
}

export interface ButtonHKActionProps {
    highlightHotkey: typeof highlightHotkey
}

export interface ButtonHKEventData {
    path?: string
}

export interface ButtonHKOwnProps extends ButtonSelectProps, HKLabelProps {
    path?: string
    maxKeysCount?: number
    containerClassName?: string

    onClick?(data?: ButtonSelectEventData): void

    onMouseDown?(data?: ButtonSelectEventData): void

    onMouseUp?(data?: ButtonSelectEventData): void

    onMouseEnter?(data?: ButtonSelectEventData): void

    onMouseLeave?(data?: ButtonSelectEventData): void
}

export interface ButtonHKProps extends ButtonHKStateProps, ButtonHKActionProps, ButtonHKOwnProps {

}
export type ButtonHKImperativeHandlers = React.ElementRef<typeof ButtonSelect>

const ButtonHKComponent = React.forwardRef<ButtonHKImperativeHandlers, ButtonHKProps>((props, ref) => {

    const {
        isHotkeyed,
        highlightHotkey: _highlightHotkey,
        path,
        maxKeysCount,
        settingMode: _settingMode,
        containerClassName,
        highlightedPath: _highlightedPath,
        hkLabel,
        hkLabelFormatter,
        hkData0,
        hkData1,
        hkData2,
        hkData3,
        onClick,
        onMouseDown,
        onMouseUp,
        onMouseEnter,
        onMouseLeave,
        autofocus,
        autoblur,
        ...buttonProps
    } = props;

    const hkLabelProps = {
        hkLabel,
        hkLabelFormatter,
        hkData0,
        hkData1,
        hkData2,
        hkData3,
    };

    const [pressed, setPressed] = React.useState(false);

    const buttonRef = useRef<ButtonHKImperativeHandlers>(null);

    React.useImperativeHandle(ref, () => ({
        focus: () => buttonRef.current?.focus(),
        blur: () => buttonRef.current?.blur(),
        getElement: () => buttonRef.current?.getElement() ?? null,
        click: (e) => buttonRef.current?.click(e),
    }), [buttonRef]);

    const handleHotkeyTrigger = React.useCallback((e: keyboardjs.KeyEvent, _hotkey?: unknown, _data?: unknown, isRelease?: boolean) => {
        buttonRef.current?.click(e);
        !isRelease && setTimeout(setPressed, 200, false);
    }, [setPressed, buttonRef]);

    const handlePress = React.useCallback((_e?: unknown) => {
        setPressed(true);
    }, [setPressed]);

    const handleRelease = React.useCallback((_e?: unknown) => {
        setPressed(false);
    }, [setPressed]);

    const withPath = React.useCallback((data?: ButtonSelectEventData): ButtonSelectEventData => {
        const next: ButtonSelectEventData = {...(data ?? {}), value: data?.value}
        if (path !== undefined) Object.assign(next, {path})
        return next
    }, [path]);

    const handleClick = React.useCallback((data?: ButtonSelectEventData) => {
        onClick?.(withPath(data))
    }, [onClick, withPath]);

    const handleMouseDown = React.useCallback((data?: ButtonSelectEventData) => {
        onMouseDown?.(withPath(data))
    }, [onMouseDown, withPath]);

    const handleMouseUp = React.useCallback((data?: ButtonSelectEventData) => {
        onMouseUp?.(withPath(data))
    }, [onMouseUp, withPath]);

    const handleMouseEnter = React.useCallback((data?: ButtonSelectEventData) => {
        onMouseEnter?.(withPath(data))
    }, [onMouseEnter, withPath]);

    const handleMouseLeave = React.useCallback((data?: ButtonSelectEventData) => {
        onMouseLeave?.(withPath(data))
    }, [onMouseLeave, withPath]);

    return (
        <div className={classNames('hotkey-button', containerClassName)}>
            <ButtonSelect
                ref={buttonRef}
                onClick={handleClick}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                {...buttonProps}
                pressed={pressed}
            />
            {path && (
                <>
                    <ButtonHotkeyInputs
                        maxKeysCount={maxKeysCount}
                        path={path}
                        type={HotkeyControlType.Cycled}
                        autoblur={autoblur}
                        autofocus={autofocus}
                        {...hkLabelProps}
                    />
                    {isHotkeyed && (
                        <ButtonHotkeyTrigger
                            path={path}
                            onRelease={handleRelease}
                            onEveryPress={handlePress}
                            onTrigger={handleHotkeyTrigger}
                        />
                    )}
                </>
            )}
        </div>
    );
});

const mapStateToProps: MapStateToProps<ButtonHKStateProps, ButtonHKOwnProps, AppState> = (state, {path}) => ({
    isHotkeyed: !!path && !!state.hotkeys.buttons[path],
    settingMode: state.hotkeys.setting,
    highlightedPath: state.hotkeys.highlightedPath,
    autoblur: state.hotkeys.autoblur,
    autofocus: state.hotkeys.autofocus,
});

const mapDispatchToProps: MapDispatchToProps<ButtonHKActionProps, ButtonHKOwnProps> = {
    highlightHotkey,
};

export const ButtonHK = connect<ButtonHKStateProps, ButtonHKActionProps, ButtonHKOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps,
    null,
    {
        forwardRef: true
    }
)(ButtonHKComponent);
