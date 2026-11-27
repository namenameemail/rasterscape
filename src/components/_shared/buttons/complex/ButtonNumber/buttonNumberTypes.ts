import {ButtonSelectEventData, ButtonSelectProps} from "../../simple/ButtonSelect";
import {ChangeFunctionState, ECFType} from "../../../../../store/changeFunctions/types";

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
