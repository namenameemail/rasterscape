import {PatternService} from "../../PatternService";
import {PatternValuesService} from "../PatternValuesService";


export interface CanvasServiceEvent {
    events: (MouseEvent | null)[]
    context: CanvasRenderingContext2D
    canvas: HTMLCanvasElement
    gpuAhead?: boolean
}

export type ToolHandlers = {
    onClick?: (e: CanvasServiceEvent, neighbor?: PatternValuesService) => void,
    onDown?: (e: CanvasServiceEvent) => void,
    onDraw?: (e: CanvasServiceEvent, neighbor?: PatternValuesService) => void,
    onRelease?: (e: CanvasServiceEvent) => void,
};

export interface ToolService {
    patternService: PatternService
    handlers: ToolHandlers
    setSize?: (width: number, height: number) => void
}



// export type DrawToolProps = {
//     targetPattern: PatternState
//     toolPattern?: PatternState
//     toolParams: DrawToolParams
//     coordinates: RepeatingCoordinatesItem[]
//
// };
