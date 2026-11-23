import * as React from "react";
import classNames from "classnames";
import "./styles.scss";
import { Button as B2 } from 'bbuutoonnss'

export interface ButtonEventData {
    value: any,
    name?: string,
    e?: any,
    data?: any,
}

export interface ButtonProps {
    onClick?(data?: ButtonEventData): void

    onDoubleClick?(data?: ButtonEventData): void

    onMouseEnter?(data?: ButtonEventData): void

    onMouseLeave?(data?: ButtonEventData): void

    onMouseDown?(data?: ButtonEventData): void

    onMouseUp?(data?: ButtonEventData): void

    onMouseMove?(data?: ButtonEventData): void

    onBlur?(data?: ButtonEventData): void

    onFocus?(data?: ButtonEventData): void

    onKeyDown?(e?: React.KeyboardEvent): void

    onKeyUp?(e?: React.KeyboardEvent): void

    onKeyPress?(e?: React.KeyboardEvent): void

    value?: any
    name?: string
    data?: any

    className?: string
    children?: React.ReactNode,
    disabled?: boolean
    width?: number
    height?: number
    autofocus?: boolean
    autoblur?: boolean

    pressed?: boolean
    style?: React.CSSProperties

    ref?: React.RefObject<any>

    [prop: string]: any
}

export interface ButtonImperativeHandlers {
    focus(): void

    blur(): void

    getElement(): HTMLButtonElement | null

    click(e?: React.SyntheticEvent | Event): void
}

export const Button = React.forwardRef<ButtonImperativeHandlers, ButtonProps>((props, ref) => {
    const {
        children,
        className,
        value,
        name,
        data,
        disabled,
        width,
        height,
        pressed,
        autofocus,
        autoblur,
        style,
        onClick,
        onDoubleClick,
        onMouseEnter,
        onMouseLeave,
        onMouseDown,
        onMouseUp,
        onMouseMove,
        onBlur,
        onFocus,
        onKeyDown,
        onKeyUp,
        onKeyPress,
    } = props;

    return (
        <B2
            ref={ref}
            className={className}
            value={value}
            name={name}
            data={data}
            disabled={disabled}
            width={width}
            height={height}
            pressed={pressed}
            autofocus={autofocus}
            autoblur={autoblur}
            {...(style ? {style} : null)}
            onClick={onClick}
            onDoubleClick={onDoubleClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            onBlur={onBlur}
            onFocus={onFocus}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onKeyPress={onKeyPress}
        >
            {children}
        </B2>
    );
});

export const Button2 = React.forwardRef<ButtonImperativeHandlers, ButtonProps>((props, ref) => {

    const {
        children,
        height,
        onClick,
        onDoubleClick,
        onMouseEnter,
        onMouseLeave,
        onMouseDown,
        onMouseUp,
        onMouseMove,
        onBlur,
        onFocus,
        disabled,
        width,
        className,
        value,
        name,
        data,
        pressed,
        autofocus,
        autoblur,
        onKeyDown,
        onKeyUp,
        onKeyPress,
        style: styleProp,
    } = props;

    const buttonRef = React.useRef<HTMLButtonElement>(null);

    const getButtonEventData = React.useCallback((e?: React.SyntheticEvent): ButtonEventData => {
        return {
            value, name, data, e
        }
    }, [value, name, data]);

    const handleClick = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        onClick && onClick(getButtonEventData(e))

        buttonRef.current?.focus();
    }, [disabled, onClick, getButtonEventData, buttonRef]);

    const handleDoubleClick = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => !disabled && onDoubleClick && onDoubleClick(getButtonEventData(e)),
        [disabled, onDoubleClick, getButtonEventData]);

    const handleMouseEnter = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autofocus)
            buttonRef.current?.focus();

        onMouseEnter?.(getButtonEventData(e));

    }, [disabled, onMouseEnter, getButtonEventData, autofocus]);

    const handleMove = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autofocus && document.activeElement !== buttonRef.current)
            buttonRef.current?.focus();

        onMouseMove?.(getButtonEventData(e));

    }, [disabled, onMouseMove, getButtonEventData, autofocus]);

    const handleMouseLeave = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autoblur)
            buttonRef.current?.blur();

        onMouseLeave?.(getButtonEventData(e));

    }, [disabled, onMouseLeave, getButtonEventData, autoblur]);

    const handleUp = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => !disabled && onMouseUp?.(getButtonEventData(e)),
        [disabled, onMouseUp, getButtonEventData]);

    const handleDown = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => !disabled && onMouseDown?.(getButtonEventData(e)),
        [disabled, onMouseDown, getButtonEventData]);

    const handleBlur = React.useCallback(
        (e: React.FocusEvent<HTMLButtonElement>) => !disabled && onBlur?.(getButtonEventData(e)),
        [disabled, onBlur, getButtonEventData]);

    const handleFocus = React.useCallback(
        (e: React.FocusEvent<HTMLButtonElement>) => !disabled && onFocus?.(getButtonEventData(e)),
        [disabled, onFocus, getButtonEventData]);

    const style = React.useMemo(() => ({width, height, ...styleProp}), [width, height, styleProp]);

    React.useImperativeHandle(ref, () => ({
        focus: () => {
            buttonRef.current?.focus();
        },
        blur: () => {
            buttonRef.current?.blur();
        },
        getElement: () => {
            return buttonRef.current
        },
        click: (e) => {
            handleClick(e as React.MouseEvent<HTMLButtonElement>)
        }
    }), [buttonRef, handleClick]);

    return (
        <button
            ref={buttonRef}
            className={classNames("button", className, {
                ["button-pressed"]: pressed,
            })}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleUp}
            onMouseDown={handleDown}
            onMouseMove={handleMove}
            onBlur={handleBlur}
            onFocus={handleFocus}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onKeyPress={onKeyPress}
            style={style}
            disabled={disabled}
        >
            {children}
        </button>
    );
});
