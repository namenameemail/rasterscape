import type {CSSProperties} from "react";
import {ButtonNumberProps} from "./buttonNumberTypes";

export type ButtonNumberSnap = {
    value: any
    startPoint: [number, number] | null
    changingStartValue?: number
    changeFunctionParams?: any
    changeFunctionId?: string
    className?: string
    style?: CSSProperties
    autoblur?: boolean
    autofocus?: boolean
    getText?: ButtonNumberProps["getText"]
}

export const shouldUpdateButtonNumber = (prev: ButtonNumberSnap | null, next: ButtonNumberSnap) => {
    if (!prev) return true;
    return next.value !== prev.value
        || !!next.startPoint
        || !!prev.startPoint
        || next.changingStartValue !== prev.changingStartValue
        || next.changeFunctionParams !== prev.changeFunctionParams
        || next.changeFunctionId !== prev.changeFunctionId
        || next.className !== prev.className
        || next.style !== prev.style
        || next.autoblur !== prev.autoblur
        || next.autofocus !== prev.autofocus
        || next.getText !== prev.getText;
};
