import {PatternConfig, PatternParams} from "./pattern/types";
import {leaveRoom} from "./room/actions";
import {EPatternsAction} from "./consts";
import {AppDispatch, AppState, patternsService} from "./../index";
import {patternId} from "./helpers";
import {initHistory} from "./history/actions";
import {EToolType} from "../tool/types";
import {setActivePattern, stopPatternDeleteHold} from "../activePattern";

// TODO типы


export const addPattern = (config?: PatternConfig, params?: PatternParams) => (dispatch: AppDispatch, getState: () => AppState) => {
    const state = getState();
    const id = patternId(Object.keys(state.patterns));
    const patternConfig = config ?? {}
    const startImage = patternConfig.startImage || new ImageData(patternConfig.width || 400, patternConfig.height || 400);
    const startMask = patternConfig.startMask || new ImageData(patternConfig.width || 400, patternConfig.height || 400);
    const width = startImage.width;
    const height = startImage.height;

    const tool = state.tool.current;
    const patternService = patternsService.addPattern(id)
    patternService.maskService.setEnabled(!!patternConfig.mask)
    patternService.maskService.setImageData(startMask)
    patternService.maskService.setInverted(!!params?.mask?.inverse)
    patternService.canvasService.setImageData(startImage)
    patternService.valuesService.update()
    if (tool === EToolType.Brush)
        patternService.patternToolService.bindTool(tool, state.brush.params.brushType, width, height)
    if (tool === EToolType.Line)
        patternService.patternToolService.bindTool(tool, state.line.params.type, width, height)

    dispatch({
        type: EPatternsAction.ADD_PATTERN,
        id,
        params,
        config: {
            ...patternConfig,
            width,
            height
        }
    });

    dispatch(initHistory(id))

    dispatch(setActivePattern(id));
}

export const removePattern = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const state = getState();
    const patternIds = Object.keys(state.patterns);
    const activePatternId = state.activePattern.patternId;
    const deletedIndex = patternIds.indexOf(id);
    const remainingIds = patternIds.filter(patternId => patternId !== id);

    dispatch(leaveRoom(id));

    dispatch({type: EPatternsAction.REMOVE_PATTERN, id});

    patternsService.deletePattern(id);

    if (activePatternId === id) {
        const nextIndex = Math.min(deletedIndex, remainingIds.length - 1);
        dispatch(setActivePattern(remainingIds[nextIndex] ?? null));
    }

    if (state.activePattern.deleteHoldPatternId === id) {
        dispatch(stopPatternDeleteHold());
    }
}

