import * as React from "react";
import classnames from 'classnames'

export interface InputNumberProps {

    min?: number
    max?: number | null
    step?: number
    value?: number
    delay?: number
    notZero?: boolean

    className?: string

    autofocus?: boolean
    autoblur?: boolean

    onChange(value: number): void

    onMouseEnter?(e: React.MouseEvent<HTMLInputElement>): void

    onMouseLeave?(e: React.MouseEvent<HTMLInputElement>): void
}


export const InputNumber: React.FC<InputNumberProps> = (props) => {

    const {
        className, value, onChange,
        min = 0, max = 1, step = 0.05,
        autofocus,
        autoblur,
        onMouseEnter,
        onMouseLeave,
    } = props;

    const inputRef = React.useRef<HTMLInputElement>(null);

    const [_value, set_value] = React.useState(value);
    const [__value, set__value] = React.useState(value);

    React.useEffect(() => {
        if (value !== __value) {
            set_value(value)
            set__value(value)
        }
    }, [__value, value]);

    const changeHandler = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const n_value = +e.target.value;

        set_value(n_value);
    }, []);

    const blurHandler = React.useCallback(() => {
        if (typeof _value !== 'number') return
        onChange(_value);
    }, [onChange, _value]);

    const keyPressHandler = React.useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && typeof _value === 'number') {
            onChange(_value);
        }
    }, [onChange, _value]);

    const handleMouseEnter = React.useCallback((e: React.MouseEvent<HTMLInputElement>) => {

        if (autofocus)
            inputRef.current?.focus();

        onMouseEnter?.(e);

    }, [onMouseEnter, inputRef, autofocus]);

    const handleMouseLeave = React.useCallback((e: React.MouseEvent<HTMLInputElement>) => {

        if (autoblur)
            inputRef.current?.blur();

        onMouseLeave?.(e);

    }, [onMouseLeave, inputRef, autoblur]);

    return (
        <input
            ref={inputRef}
            className={classnames("input-number", className)}
            type="number"
            step={step}
            min={min}
            max={max ?? undefined}
            value={_value}
            onBlur={blurHandler}
            onChange={changeHandler}
            onKeyPress={keyPressHandler}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        />
    );
};