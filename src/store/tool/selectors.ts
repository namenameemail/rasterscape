import {createSelector} from "reselect";
import {AppState} from "../index";
import {DrawToolParams, DrawToolType, EToolType} from "./types";
import {PatternState} from "../patterns/pattern/types";

const drawType = (tool: EToolType, brush: DrawToolType, line: DrawToolType): DrawToolType | undefined => {
    if (tool === EToolType.Brush) return brush
    if (tool === EToolType.Line) return line
    return undefined
}

const drawParams = (tool: EToolType, brush: DrawToolParams, line: DrawToolParams): DrawToolParams | undefined => {
    if (tool === EToolType.Brush) return brush
    if (tool === EToolType.Line) return line
    return undefined
}

export const toolTypeSelector = createSelector(
    (state: AppState) => state.tool.current,
    (state: AppState) => state.brush.params.brushType,
    (state: AppState) => state.line.params.type,
    drawType,
);

export const toolParamsSelector = createSelector(
    (state: AppState) => state.tool.current,
    (state: AppState) => state.brush.params.paramsByType[state.brush.params.brushType],
    (state: AppState) => state.line.params,
    drawParams,
);

export const toolPatternSelector = createSelector(
    toolParamsSelector,
    (state: AppState) => state.patterns,
    (toolParams, patterns): PatternState | null => {
        if (!toolParams || !('patternId' in toolParams) || typeof toolParams.patternId !== 'string') return null
        return patterns[toolParams.patternId] ?? null
    }
);
