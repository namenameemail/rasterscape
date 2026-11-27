import * as React from "react";
import classNames from "classnames";
import {ButtonSelect, ButtonSelectImperativeHandlers} from "../../simple/ButtonSelect";
import './styles.scss';
import {amplitudeComponent} from "./amplitudeComponents";
import {ButtonNumberSnap, shouldUpdateButtonNumber} from "./buttonNumberUpdate";
import type {ButtonNumberProps} from "./buttonNumberTypes";
import {useButtonNumberGestures} from "./useButtonNumberGestures";

export {ValueD} from "./valueD";
export type {ButtonNumberEventData, ButtonNumberProps, ButtonNumberState} from "./buttonNumberTypes";

export interface ButtonNumber {
    focus(): void
    handlePress(e?: any, priority?: boolean): void
    handleRelease(e?: any): void
}

const DEFAULT_WIDTH = 70;

const ButtonNumberComponent = React.forwardRef<ButtonNumber, ButtonNumberProps>(function ButtonNumberComponent(props, ref) {
    const buttonRef = React.useRef<ButtonSelectImperativeHandlers>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const [value, setValue] = React.useState<any>(props.value || props.range?.[0] || props.from);
    const [rangeState, setRangeState] = React.useState<[number, number]>(
        (props.range || [props.from, props.to]) as [number, number],
    );
    const [startPoint, setStartPoint] = React.useState<[number, number] | null>(null);
    const [startValue, setStartValue] = React.useState<any>(null);
    const [pressed, setPressed] = React.useState(false);
    const [clicked, setClicked] = React.useState(false);

    const valueRef = React.useRef(value);
    valueRef.current = value;
    const startPointRef = React.useRef(startPoint);
    startPointRef.current = startPoint;
    const startValueRef = React.useRef(startValue);
    startValueRef.current = startValue;
    const pressedRef = React.useRef(pressed);
    pressedRef.current = pressed;
    const clickedRef = React.useRef(clicked);
    clickedRef.current = clicked;

    const elementRef = React.useRef<React.ReactElement | null>(null);
    const snapRef = React.useRef<ButtonNumberSnap | null>(null);

    const {handleDown, handleLeave, handleKeyDown, handleKeyUp} = useButtonNumberGestures({
        ref,
        buttonRef,
        canvasRef,
        propsRef,
        valueRef,
        startPointRef,
        startValueRef,
        pressedRef,
        clickedRef,
        clicked,
        setValue,
        setStartPoint,
        setStartValue,
        setPressed,
        setClicked,
    });

    const {
        changingStartValue,
        changeFunction,
        changeFunctionId,
        changeFunctionType,
        changeFunctionParams,
        width = DEFAULT_WIDTH,
        className,
        text,
        valueD: _valueD,
        setValueInChangingList: _setValueInChangingList,
        deactivateValueChanging: _deactivateValueChanging,
        activateValueChanging: _activateValueChanging,
        toStartValue: _toStartValue,
        setStartValue: _setStartValue,
        onPress: _onPress,
        onRelease: _onRelease,
        addHotkey: _addHotkey,
        precisionGain: _precisionGain,
        getText,
        hotkeyDisabled,
        integer,
        from,
        to,
        range,
        precision,
        pres,
        ...otherProps
    } = props;

    const valueNeedsSync = !startPoint && props.value !== value && !Object.is(props.value, value);
    const prevFrom: number | undefined = undefined;
    const prevTo: number | undefined = undefined;
    const nextRange = (range || [from, to]) as [number, number];
    const rangeInputChanged = rangeState !== range || prevFrom !== from || prevTo !== to;
    const nextRangeState = rangeInputChanged ? nextRange : rangeState;
    const rangeNeedsSync = nextRangeState !== rangeState && (
        nextRangeState[0] !== rangeState[0]
        || nextRangeState[1] !== rangeState[1]
        || (!!range && nextRangeState !== rangeState)
    );

    if (valueNeedsSync) setValue(props.value);
    if (rangeNeedsSync) setRangeState(nextRangeState);
    if (valueNeedsSync || rangeNeedsSync) return elementRef.current;

    const snap: ButtonNumberSnap = {
        value,
        startPoint,
        changingStartValue,
        changeFunctionParams,
        changeFunctionId,
        className,
        style: props.style,
        autoblur: props.autoblur,
        autofocus: props.autofocus,
        getText,
    };
    const shouldUpdate = shouldUpdateButtonNumber(snapRef.current, snap);
    snapRef.current = snap;
    if (!shouldUpdate && elementRef.current) return elementRef.current;

    const shownValue = value === undefined ? 0 : value;
    const amplitudeKey = (changeFunctionParams?.type || changeFunctionType) as keyof typeof amplitudeComponent;
    const Amplitude = amplitudeKey && amplitudeComponent[amplitudeKey];
    const amplitudeParams = changeFunctionParams?.type
        ? changeFunctionParams.typeParams[changeFunctionParams.type]
        : changeFunctionParams;

    const element = (
        <ButtonSelect
            {...otherProps}
            className={classNames("button-number", className, {
                ["button-number-active"]: !!startValue,
            })}
            width={width}
            ref={buttonRef}
            onMouseLeave={handleLeave}
            onMouseDown={handleDown}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
        >
            <div
                className={"button-number-value"}
                style={{width: (shownValue - rangeState?.[0]) / (rangeState?.[1] - rangeState?.[0]) * 100 + "%"}}>
                <span>{(getText || ((n: number) => n.toFixed(pres)))(shownValue)}</span>
            </div>

            {changeFunctionId && Amplitude &&
            <Amplitude
                changing={!!startPoint}
                range={rangeState}
                buttonWidth={width}
                params={amplitudeParams}
                type={changeFunctionParams?.type}

                changingStartValue={changingStartValue}
                changeFunctionId={changeFunctionId}
                changeFunction={changeFunction}
            />}
            <canvas
                width={width}
                height={20}
                ref={canvasRef}/>
        </ButtonSelect>
    );
    elementRef.current = element;
    return element;
});

export const ButtonNumber = ButtonNumberComponent;
