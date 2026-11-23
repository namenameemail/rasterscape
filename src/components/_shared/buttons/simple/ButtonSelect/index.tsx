import * as React from "react";
import {Button, ButtonEventData, ButtonImperativeHandlers, ButtonProps} from "../Button";
import classNames from "classnames";
import './styles.scss';

export interface ButtonSelectEventData extends ButtonEventData {
    selected?: boolean
    path?: string
}

export interface ButtonSelectProps extends ButtonProps {
    selected?: boolean

    onClick?(data?: ButtonSelectEventData): void

    onMouseDown?(data?: ButtonSelectEventData): void

    onMouseUp?(data?: ButtonSelectEventData): void

    onMouseEnter?(data?: ButtonSelectEventData): void

    onMouseLeave?(data?: ButtonSelectEventData): void
}

export interface ButtonSelectImperativeHandlers extends ButtonImperativeHandlers {

}

export const  ButtonSelect = React.forwardRef<ButtonSelectImperativeHandlers, ButtonSelectProps>((_props, ref) => {

    const {
        className,
        selected,
        onClick,
        onMouseDown,
        onMouseUp,
        onMouseEnter,
        onMouseLeave,
        disabled,
        value,
        ...props
    } = _props;

    const buttonRef = React.useRef<ButtonImperativeHandlers>(null);

    React.useImperativeHandle(ref, () => ({
        focus: () => {
            !disabled && buttonRef.current?.focus();
        },
        blur: () => {
            buttonRef.current?.blur();
        },
        getElement: () => {
            return buttonRef.current?.getElement() ?? null;
        },
        click: (e) => {
            !disabled && buttonRef.current?.click(e);
        }
    }), [buttonRef, disabled, value]);


    const handleClick = React.useCallback((data?: ButtonEventData) => {
        onClick?.({...data, value: data?.value, selected})
    }, [selected, onClick]);

    const handleMouseDown = React.useCallback((data?: ButtonEventData) => {
        onMouseDown?.({...data, value: data?.value, selected})
    }, [selected, onMouseDown]);

    const handleMouseUp = React.useCallback((data?: ButtonEventData) => {
        onMouseUp?.({...data, value: data?.value, selected})
    }, [selected, onMouseUp]);

    const handleMouseEnter = React.useCallback((data?: ButtonEventData) => {
        onMouseEnter?.({...data, value: data?.value, selected});
    }, [selected, onMouseEnter]);

    const handleMouseLeave = React.useCallback((data?: ButtonEventData) => {
        onMouseLeave?.({...data, value: data?.value, selected})
    }, [selected, onMouseLeave]);

    return (
        <Button
            ref={buttonRef}
            {...props}
            value={value}
            disabled={disabled}
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={classNames("button-select", className, {
                ["button-select-selected"]: selected,
            })}/>
    );

});