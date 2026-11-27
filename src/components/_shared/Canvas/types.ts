import type React from 'react';
import {RotationValue} from "../../../store/patterns/rotating/types";

export interface CanvasPoint {
    offsetX: number
    offsetY: number
    pageX: number
    pageY: number
    movementX?: number
    movementY?: number
}

export interface CanvasEvent {
    e: CanvasPoint
    pre?: CanvasPoint
    ctx: CanvasRenderingContext2D
    canvas: HTMLCanvasElement
    drawing?: boolean
    rotation?: RotationValue
}

export interface CanvasProps {
    name?: string
    value?: ImageData
    disabled?: boolean
    width?: number
    height?: number
    className?: string
    style?: React.CSSProperties

    children?: React.ReactNode

    rotation?: RotationValue

    pointerLock?: boolean

    drawOnMove?: boolean

    throttle?: boolean

    onDown?(e: CanvasEvent): void

    onUp?(e: CanvasEvent): void

    onDraw?(e: CanvasEvent): void

    onClick?(e: CanvasEvent): void

    onMove?(e: CanvasEvent): void

    downProcess?(e: CanvasEvent): void

    releaseProcess?(e: CanvasEvent): void

    onChange?(imageData?: ImageData): void

    onLeave?(e?: MouseEvent): void
    onEnter?(e?: MouseEvent): void

    onEnterDraw?(e?: React.MouseEvent): void

    onLeaveDraw?(e?: MouseEvent | React.MouseEvent): void

    demonstration?: boolean

    onDemonstrationUnload?(): void
}

export interface CanvasState {
    drawing: boolean
    startEvent: MouseEvent | null
    modalWindowOpen: boolean
    mouseInsideCanvas: boolean
}
