import * as React from "react";
import {ButtonSelect, type ButtonSelectEventData} from "bbuutoonnss";
import {ButtonNumberProps} from "./buttonNumberTypes";
import {DragPoint} from "./valueD";
import {buttonNumberStep, calcButtonNumberValue} from "./calcButtonNumberValue";

const dragPointFromEvent = (e: object): DragPoint | null => {
    if (
        !('clientX' in e) || typeof e.clientX !== 'number'
        || !('clientY' in e) || typeof e.clientY !== 'number'
        || !('pageX' in e) || typeof e.pageX !== 'number'
        || !('pageY' in e) || typeof e.pageY !== 'number'
    ) return null;
    return {
        clientX: e.clientX,
        clientY: e.clientY,
        pageX: e.pageX,
        pageY: e.pageY,
        movementX: 'movementX' in e && typeof e.movementX === 'number' ? e.movementX : 0,
        movementY: 'movementY' in e && typeof e.movementY === 'number' ? e.movementY : 0,
    };
};

interface ButtonNumberHandle {
    focus(): void
    handlePress(e?: any, priority?: boolean): void
    handleRelease(e?: any): void
}

export const useButtonNumberGestures = (args: {
    ref: React.ForwardedRef<ButtonNumberHandle>
    buttonRef: React.RefObject<React.ElementRef<typeof ButtonSelect>>
    canvasRef: React.RefObject<HTMLCanvasElement>
    propsRef: React.MutableRefObject<ButtonNumberProps>
    valueRef: React.MutableRefObject<any>
    startPointRef: React.MutableRefObject<[number, number] | null>
    startValueRef: React.MutableRefObject<any>
    pressedRef: React.MutableRefObject<boolean>
    clickedRef: React.MutableRefObject<boolean>
    clicked: boolean
    setValue: (value: any) => void
    setStartPoint: (point: [number, number] | null) => void
    setStartValue: (value: any) => void
    setPressed: (pressed: boolean) => void
    setClicked: (clicked: boolean) => void
}) => {
    const {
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
    } = args;

    const eRef = React.useRef<DragPoint | null>(null);
    const preRef = React.useRef<DragPoint | null>(null);
    const controlKeyRef = React.useRef<number | null>(null);
    const moveHandlerRef = React.useRef<(e: MouseEvent) => void>(() => {});
    const upHandlerRef = React.useRef<(e?: DragPoint | null) => void>(() => {});
    const pressedHandlerRef = React.useRef<(e: MouseEvent) => void>(() => {});
    const keyUpHandlerRef = React.useRef<(e: React.KeyboardEvent | KeyboardEvent) => void>(() => {});
    const pressHandlerRef = React.useRef<(e?: any, priority?: boolean) => void>(() => {});
    const releaseHandlerRef = React.useRef<(e?: any) => void>(() => {});
    const listeners = React.useRef({
        move(e: Event) {
            if (!(e instanceof MouseEvent)) return;
            moveHandlerRef.current(e);
        },
        up(e: Event) {
            if (!(e instanceof MouseEvent)) return;
            upHandlerRef.current(e);
        },
        pressed(e: Event) {
            if (!(e instanceof MouseEvent)) return;
            pressedHandlerRef.current(e);
        },
        keyUp(e: Event) {
            if (!(e instanceof KeyboardEvent)) return;
            keyUpHandlerRef.current(e);
        },
    });

    const calcValue = (e: DragPoint, locked?: boolean) => calcButtonNumberValue(
        e,
        locked,
        propsRef.current,
        startPointRef.current,
        startValueRef.current,
        valueRef.current,
        preRef.current,
    );

    const handleMove = (e: MouseEvent) => {
        const prev = eRef.current;
        preRef.current = prev;
        eRef.current = !propsRef.current.disablePointerLock ? {
            ...e,
            pageX: (prev as DragPoint).pageX + e.movementX,
            pageY: (prev as DragPoint).pageY + e.movementY,
        } : e;

        const {onChange, name, selected} = propsRef.current;
        const value = calcValue(e, true);

        onChange && onChange({e, value, name, selected});

        setValue(value);
    };

    const handleUp = (e?: DragPoint | null) => {
        e = e || preRef.current;
        preRef.current = null;

        if (!propsRef.current.disablePointerLock) {
            document.exitPointerLock();
        }

        // //  modulation

        // redPoint1.hide();


        const {
            onMouseUp,
            name,
            selected,
        } = propsRef.current;
        const value = calcValue(e as DragPoint, true);


        // const one = this.calculateOneStep(value);
        // const d = Math.abs(value - this.state.startValue);
        // if (d < one) {
        //
        //     const {left} = getOffset(e.target);
        //
        //     const increment = (left + width / 2) < e.pageX
        //         ? ((left + width * 3 / 4) < e.pageX ? (precisionGain * one) : one)
        //         : ((left + width / 4) < e.pageX ? -one : (-precisionGain * one));
        //
        //     value = Math.min(Math.max(
        //         this.state.startValue + increment
        //         , from || range?.[0]), to || range?.[1]);
        //
        //     onChange && onChange({e, value, name, selected});
        // } else {
        //     onClick && onClick({value, name, e, selected});
        // }


        onMouseUp && onMouseUp({e, value, name, selected});

        setValue(value);
        setStartValue(null);
        setStartPoint(null);
        setClicked(false);
    };

    const handleDown = (data: ButtonSelectEventData) => {
        // coordHelper2.writeln('DOWN');
        if (!propsRef.current.disablePointerLock) {
            canvasRef.current?.requestPointerLock();
        }

        if (startValueRef.current) {
            return;
        }

        const event = data.e;
        if (!event) return;
        const point = dragPointFromEvent(event);
        if (!point) return;
        event.persist();
        eRef.current = point;

        const {onMouseDown, name, selected} = propsRef.current;
        const {current: value} = valueRef;

        onMouseDown && onMouseDown({e: point, value, name, selected});

        setStartValue(value);
        setStartPoint([point.clientX, point.clientY]);
        setClicked(true);

        // coordHelper2.writeln('start', e.clientX, e.clientY);
    };

    const handleClick = (data?: ButtonSelectEventData) => {
        const {onClick, name, selected} = propsRef.current;
        if (!onClick) return;
        onClick({
            name: data?.name ?? name,
            selected: data?.selected ?? selected,
            data: data?.data,
            value: typeof data?.value === 'number' ? data.value : undefined,
            e: data?.e ? dragPointFromEvent(data.e) : null,
        });
    };

    const handleLeave = () => {
    };

    const handlePress = (e?: any, priority?: boolean) => {
        if (propsRef.current.hotkeyDisabled && !priority) {
            return;
        }
        // coordHelper2.writeln('PRESS');
        if (startValueRef.current) {
            return;
        }

        const {onPress, name, selected} = propsRef.current;
        const {current: value} = valueRef;

        onPress && onPress({e, value, name, selected});

        setStartValue(value);
        setStartPoint(null);
        setPressed(true);

        document.addEventListener("mousemove", listeners.current.pressed);
    };

    const handlePressed = (e: MouseEvent) => {
        if (!startPointRef.current) {
            // redPoint1.set(e.clientX, e.clientY);
            setStartPoint([e.clientX, e.clientY]);
        } else {
            const {onChange, name, selected} = propsRef.current;
            const value = calcValue(e, false);

            onChange && onChange({e, value, name, selected});

            setValue(value);
        }
    };

    const handleRelease = (e?: any) => {
        // coordHelper2.writeln('RELEASE');

        // redPoint1.hide();

        const {onRelease, name, selected} = propsRef.current;
        const {current: value} = valueRef;

        onRelease && onRelease({value, name, e, selected});

        setValue(value);
        setStartValue(null);
        setStartPoint(null);
        setPressed(false);

        document.removeEventListener("mousemove", listeners.current.pressed);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.keyCode === 32) {
            e.preventDefault();

            controlKeyRef.current = e.keyCode;

            handlePress(e, true);

            document.addEventListener('keyup', listeners.current.keyUp);
        }

        let i = 0;
        if (e.keyCode === 38) {
            e.preventDefault();
            i = 1;
        } else if (e.keyCode === 40) {
            e.preventDefault();
            i = -1
        }

        if (!i) return;

        i *= e.shiftKey ? 10 : 1;

        const {onChange, name, value: oldValue, selected, pres} = propsRef.current;
        const base = typeof oldValue === 'number' ? oldValue : 0;
        const value = base + i * buttonNumberStep(pres ?? 0);
        onChange?.({e, value, name, selected});
    };

    const handleKeyUp = (e: React.KeyboardEvent | KeyboardEvent) => {
        if (e.keyCode === controlKeyRef.current) {
            e.preventDefault();

            controlKeyRef.current = null;

            if (pressedRef.current) {
                handleRelease();

                document.removeEventListener("keyup", listeners.current.keyUp);
            }
        }
    };

    moveHandlerRef.current = handleMove;
    upHandlerRef.current = handleUp;
    pressedHandlerRef.current = handlePressed;
    keyUpHandlerRef.current = handleKeyUp;
    pressHandlerRef.current = handlePress;
    releaseHandlerRef.current = handleRelease;

    React.useEffect(() => {
        if (!clicked) return;
        const {move, up} = listeners.current;
        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", up);
        return () => {
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", up);
        };
    }, [clicked]);

    React.useEffect(() => () => {
        if (pressedRef.current) releaseHandlerRef.current();
        if (clickedRef.current) upHandlerRef.current();
    }, [clickedRef, pressedRef]);

    React.useImperativeHandle(ref, () => ({
        focus: () => {
            buttonRef.current?.focus();
        },
        handlePress: (e?: any, priority?: boolean) => pressHandlerRef.current(e, priority),
        handleRelease: (e?: any) => releaseHandlerRef.current(e),
    }), [buttonRef]);

    return {handleDown, handleClick, handleLeave, handleKeyDown, handleKeyUp};
};
