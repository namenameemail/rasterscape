import * as React from "react";
import classNames from "classnames";
import {ButtonSelect, ButtonSelectImperativeHandlers, ButtonSelectProps, ButtonSelectEventData} from "../../simple/ButtonSelect";
import {ChangeFunctionState, ECFType} from "../../../../../store/changeFunctions/types";
import {LoopAmplitude} from "./LoopAmplitude";
import {ParaboloidAmplitude, Sis2Amplitude} from "./ParaboloidAmplitude";
import {SinAmplitude} from "./SinAmplitude";
import './styles.scss';
import {WaveType} from "../../../../../store/changeFunctions/functions/wave";
import {FxyType} from "../../../../../store/changeFunctions/functions/fxy";
import {NoiseAmplitude} from "./NoiseAmplitude";
import {TimeDrawAmplitude} from "./TimeDrawAmplitude";
import {FxyArrayAmplitude} from "./FxyArrayAmplitude";

const DEFAULT_WIDTH = 70;

type DragPoint = {
    clientX: number
    clientY: number
    pageX: number
    pageY: number
    movementX: number
    movementY: number
    persist?: () => void
}

const dd = (x: number, y: number) => (-x + y) / Math.sqrt(2);
export const ValueD = {
    VerticalLinear: (() => {
        return (oneInPixels: number) => {
            return (oldValue: any, dx: number, dy: number) => {
                const d = dd(dx, dy);

                const k = Math.pow(Math.E, .005 * Math.abs(d));

                return oldValue - d / oneInPixels * k
            }
        }
    })(),
};

const amplitudeComponent = {
    [WaveType.Sin]: SinAmplitude,
    [WaveType.Saw]: LoopAmplitude,
    [WaveType.Noise]: NoiseAmplitude,
    [WaveType.Draw]: TimeDrawAmplitude,
    [FxyType.Parab]: ParaboloidAmplitude,
    [FxyType.Sis2]: Sis2Amplitude,
    [FxyType.Array]: FxyArrayAmplitude,
};

export interface ButtonNumberEventData extends ButtonSelectEventData {
}

export interface ButtonNumberProps extends ButtonSelectProps {

    integer?: boolean

    width?: number
    pres?: number
    precision?: number | ((value?: any) => number)
    precisionGain?: number

    text?: string

    getText?(value?: any): string

    range?: [number, number]
    from?: number
    to?: number

    disablePointerLock?: boolean

    valueD?: ((oldValue: any, dx: number, dy: number) => any) | number

    onChange?(data?: ButtonNumberEventData): void

    onMouseDown?(data?: ButtonNumberEventData): void

    onMouseUp?(data?: ButtonNumberEventData): void

    onClick?(data?: ButtonNumberEventData): void

    onPress?(data?: ButtonNumberEventData): void

    onRelease?(data?: ButtonNumberEventData): void


    changeFunction?: ChangeFunctionState
    changeFunctionId?: string
    changeFunctionType?: ECFType
    changingStartValue?: number
    changeFunctionParams?: any

    hotkeyDisabled?: boolean
}

export interface ButtonNumberState {
    value?: any
    range: [number, number]
    startPoint: [number, number] | null
    startValue?: any
    pressed: boolean
    clicked: boolean
}

export class ButtonNumber extends React.Component<ButtonNumberProps, ButtonNumberState> {

    buttonRef = React.createRef<ButtonSelectImperativeHandlers>();
    canvasRef = React.createRef<HTMLCanvasElement>();
    e: DragPoint | null = null;
    pre: DragPoint | null = null;

    constructor(props: ButtonNumberProps) {
        super(props);

        const {range, from, to} = props;


        this.state = {
            value: props.value|| range?.[0] || from,
            startPoint: null,
            startValue: null,
            pressed: false,
            clicked: false,
            range: range || [from, to] as [number, number],
        };

    }

    shouldComponentUpdate(nextProps: ButtonNumberProps, nextState: ButtonNumberState) {
        return nextState.value !== this.state.value
            || !!nextState.startPoint || !!this.state.startPoint
            || nextProps.changingStartValue !== this.props.changingStartValue
            || nextProps.changeFunctionParams !== this.props.changeFunctionParams
            || nextProps.changeFunctionId !== this.props.changeFunctionId
            || nextProps.className !== this.props.className
            || nextProps.style !== this.props.style
            || nextProps.autoblur !== this.props.autoblur
            || nextProps.autofocus !== this.props.autofocus
            || nextProps.getText !== this.props.getText;
    }

    static getDerivedStateFromProps(nextProps: ButtonNumberProps, prevState: ButtonNumberState) {
        const {range, from, to} = nextProps;
        const prev = prevState as ButtonNumberState & {from?: number, to?: number};
        return {
            ...(!prev.startPoint && nextProps.value !== prev.value ? {
                value: nextProps.value,
            } : {}),
            ...((prev.range !== range
                || prev.from !== from
                || prev.to !== to
            ) ? {
                range: range || [from, to] as [number, number],
            } : {}),
        };
    }

    handleDown = (data: ButtonSelectEventData) => {
        // coordHelper2.writeln('DOWN');
        if (!this.props.disablePointerLock) {
            this.canvasRef.current?.requestPointerLock();
        }

        if (this.state.startValue) {
            return;
        }

        const {e} = data;
        e.persist();
        this.e = e;


        // redPoint1.set(e.clientX, e.clientY);

        const {onMouseDown, name, selected} = this.props;
        const {value} = this.state;

        onMouseDown && onMouseDown({e, value, name, selected});

        this.setState(({value}) => ({
            startValue: value,
            startPoint: [e.clientX, e.clientY],
            clicked: true,
        }), () => {
            document.addEventListener("mousemove", this.handleMove);
            document.addEventListener("mouseup", this.handleUp);
        });


        // coordHelper2.writeln('start', e.clientX, e.clientY);
    };

    handleMove = (e: MouseEvent) => {

        const prev = this.e;
        this.pre = prev;
        this.e = !this.props.disablePointerLock ? {
            ...e,
            pageX: (prev as DragPoint).pageX + e.movementX,
            pageY: (prev as DragPoint).pageY + e.movementY,
        } : e;


        const {onChange, name, selected} = this.props;
        const value = this.calcValue(e, true);

        onChange && onChange({e, value, name, selected});

        this.setState({value});
    };

    calculateOneStep = (_value?: number) => {
        const {pres = 0} = this.props;
        return Math.pow(10, -pres);
    };

    handleUp = (e?: DragPoint | null) => {

        e = e || this.pre;
        this.pre = null;

        if (!this.props.disablePointerLock) {
            document.exitPointerLock();
        }


        // //  modulation

        // redPoint1.hide();


        const {
            onMouseUp,
            name,
            selected,
        } = this.props;
        const value = this.calcValue(e as DragPoint, true);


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


        this.setState({
            value,
            startValue: null,
            startPoint: null,
            clicked: false,
        }, () => {
            document.removeEventListener("mousemove", this.handleMove);
            document.removeEventListener("mouseup", this.handleUp);
        });


    };

    handleLeave = (_e?: React.MouseEvent) => {
    };

    /**
     BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY
     BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY BY KEY
     * */

    handlePress = (e?: any, priority?: boolean) => {

        if (this.props.hotkeyDisabled && !priority) {
            return;
        }
        // coordHelper2.writeln('PRESS');
        if (this.state.startValue) {
            return;
        }

        const {onPress, name, selected} = this.props;
        const {value} = this.state;

        onPress && onPress({e, value, name, selected});

        this.setState(({value}) => ({
            startValue: value,
            startPoint: null,
            pressed: true,
        }));

        document.addEventListener("mousemove", this.handlePressed);
    };

    handlePressed = (e: MouseEvent) => {
        if (!this.state.startPoint) {
            // redPoint1.set(e.clientX, e.clientY);
            this.setState({
                startPoint: [e.clientX, e.clientY]
            });
        } else {
            const {onChange, name, selected} = this.props;
            const value = this.calcValue(e, false);

            onChange && onChange({e, value, name, selected});

            this.setState({value});
        }
    };

    handleRelease = (e?: any) => {
        // coordHelper2.writeln('RELEASE');

        // redPoint1.hide();

        const {onRelease, name, selected} = this.props;
        const {value} = this.state;

        onRelease && onRelease({value, name, e, selected});

        this.setState({
            value,
            startValue: null,
            startPoint: null,
            pressed: false,
        });

        document.removeEventListener("mousemove", this.handlePressed);
    };

    /**
     CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC
     CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC CALC
     */

    calcValue = (e: DragPoint, locked?: boolean) => {
        const {range, from, to, integer, pres} = this.props;
        const startPoint = this.state.startPoint;
        if (!startPoint) return this.state.value;
        let valueD = this.props.valueD;
        let step: (oldValue: any, dx: number, dy: number) => any;

        if (!valueD) {
            step = ValueD.VerticalLinear(Math.pow(10, pres ?? 0))
        } else if (typeof valueD === 'number') {
            step = ValueD.VerticalLinear(valueD);
        } else {
            step = valueD;
        }
        // valueD = ValueD.VerticalLinear(Math.pow(10, pres))


        // let nextValue = valueD(this.state.startValue, e.clientX - this.state.redPoint1[0], e.clientY - this.state.redPoint1[1]);
        const low = (range ? range[0] : from) as number;
        const high = (range ? range[1] : to) as number;
        const preX = this.pre ? this.pre.pageX : undefined;
        const preY = this.pre ? this.pre.pageY : undefined;
        let nextValue = !locked
            ? step(this.state.startValue, e.clientX - startPoint[0], e.clientY - startPoint[1])
            : step(this.state.startValue, e.movementX + (preX as number) - startPoint[0], e.movementY + (preY as number) - startPoint[1]);
        nextValue = Math.min(Math.max(nextValue, low), high);

        if (integer) {
            nextValue = Math.round(nextValue);
        }
        return nextValue;
    };

    componentWillUnmount() {
        if (this.state.pressed) {
            this.handleRelease();

            // document.removeEventListener("mousemove", this.handlePressed);
        }

        if (this.state.clicked) {
            this.handleUp();
            // document.removeEventListener("mousemove", this.handleMove);
            // document.removeEventListener("mouseup", this.handleUp);
        }
    }

    getText = (value: number) => {
        const {getText, pres} = this.props;
        return (getText || ((n: number) => n.toFixed(pres)))(value);
    };

    focus = () => {
        this.buttonRef.current?.focus();
    };

    controlKey: number | null = null;
    handleKeyDown = (e: React.KeyboardEvent) => {

        // control
        if (e.keyCode === 32) {
            e.preventDefault();

            this.controlKey = e.keyCode;

            this.handlePress(e, true);

            document.addEventListener('keyup', this.handleKeyUp);
        }


        // buttons up down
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

        const {onChange, name, value: oldValue, selected} = this.props;

        const value = oldValue + i * this.calculateOneStep();
        onChange?.({e, value, name, selected});
    };
    // constrol buttons up
    handleKeyUp = (e: React.KeyboardEvent | KeyboardEvent) => {
        if (e.keyCode === this.controlKey) {
            e.preventDefault();

            this.controlKey = null;

            if (this.state.pressed) {
                this.handleRelease();

                document.removeEventListener("keyup", this.handleKeyUp);
            }
        }
    };

    render() {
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
            range: _range,
            precision,
            pres,
            ...otherProps
        } = this.props;
        const {value = 0, startValue, startPoint, range} = this.state;

        const amplitudeKey = (changeFunctionParams?.type || changeFunctionType) as keyof typeof amplitudeComponent;
        const Amplitude = amplitudeKey && amplitudeComponent[amplitudeKey];

        const amplitudeParams = changeFunctionParams?.type
            ? changeFunctionParams.typeParams[changeFunctionParams.type]
            : changeFunctionParams;


        return (
            <ButtonSelect
                {...otherProps}
                className={classNames("button-number", className, {
                    ["button-number-active"]: !!startValue,
                })}
                width={width}
                ref={this.buttonRef}
                onMouseLeave={this.handleLeave}
                onMouseDown={this.handleDown}
                onKeyDown={this.handleKeyDown}
                onKeyUp={this.handleKeyUp}
            >
                <div
                    className={"button-number-value"}
                    style={{width: (value - range?.[0]) / (range?.[1] - range?.[0]) * 100 + "%"}}>
                    <span>{this.getText(value)}</span>
                </div>

                {changeFunctionId && Amplitude &&
                <Amplitude
                    changing={!!startPoint}
                    range={range}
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
                    ref={this.canvasRef}/>
            </ButtonSelect>
        );
    }
}

