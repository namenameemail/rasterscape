import {ChangeFunctionState} from "../../../../../store/changeFunctions/types";

export interface AmplitudeComponentProps {
    range: [number, number]
    params: any
    changingStartValue?: number
    changeFunctionId?: string
    changeFunction?: ChangeFunctionState
    type?: string
    number?: number
    changing?: boolean
    buttonWidth?: number
}
