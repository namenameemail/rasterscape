import {type ButtonSelectEventData, type ButtonSelectProps} from "bbuutoonnss";
import {ChangeFunctionState, ECFType} from "../../../../../store/changeFunctions/types";
import {DragPoint} from "./valueD";

export interface ButtonNumberEventData extends Omit<ButtonSelectEventData, 'e' | 'value'> {
    value?: number
    e?: DragPoint | React.KeyboardEvent | KeyboardEvent | null
}

export interface ButtonNumberProps extends Omit<ButtonSelectProps, 'onChange' | 'onMouseDown' | 'onMouseUp' | 'onClick' | 'value'> {
    value?: number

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
