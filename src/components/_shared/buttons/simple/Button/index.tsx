import * as React from "react";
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
