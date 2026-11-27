import {EToolType} from "../../../store/tool/types";
import {SelectToolParams} from "../../../store/selectTool/types";
import {Segments, SelectionParams} from "../../../store/patterns/selection/types";

export interface CanvasSelectionStateProps {
    currentTool: EToolType
    selectToolParams: SelectToolParams
}

export interface CanvasSelectionActionProps {
}

export interface CanvasSelectionOwnProps {
    isActive: boolean
    isUnable?: boolean
    params: SelectionParams
    name: any
    width: number
    height: number
    value?: Segments
    className?: string
    style?: any
    transparent?: boolean
    onChange?(value: Segments, bBox: SVGRect | null): void
}

export interface CanvasSelectionProps extends CanvasSelectionStateProps, CanvasSelectionActionProps, CanvasSelectionOwnProps {
}

export interface CanvasSelectionState {
    startX: number
    startY: number
    offsetX: number
    offsetY: number
    points: any[]
    closed: boolean
    path: Segments
    prevPath: Segments | null
    curvePath: any[]
    currentSliceN: number
    cursor?: SelectionCursorType
}

export enum SelectionCursorType {
    def = "def",
    end = "end",
}
