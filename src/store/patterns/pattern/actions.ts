import {
    PatternConfig,
    UpdateOptions,
} from "./types";
import {AppDispatch, AppState, patternsService} from "../../index";
import {imageDataToCanvas} from "../../../utils/canvas/helpers/imageData";
import {addPattern} from "../actions";
import {getPatternConfig, getPatternParams} from "./helpers";
import {sendImage} from "../room/actions";
import {setVideoHeight, setVideoWidth} from "../video/actions";
import {copyToClipboard} from "../../../utils/clipboard";
import {EPatternAction} from "./consts";
import {pushHistory} from "../history/actions";
import {getSelectedImageData} from "../selection/helpers";
import {PreviewCanvasType} from "../_service/patternServices/PatternPreviewService";
import {syncPatternCook} from "../cook/syncCook";

export const bindCanvas = (id: string, canvas?: HTMLCanvasElement) => (_dispatch: AppDispatch, getState: () => AppState) => {

    const patternService = patternsService.pattern[id];

    if (!patternService) {
        return;
    }

    if (!canvas) {
        patternService.unbindCanvas();
        syncPatternCook(id);
        return;
    }

    const pattern = getState().patterns[id];

    patternService.bindCanvas(canvas, pattern.width, pattern.height);
    syncPatternCook(id);
};
export const bindPreview = (id: string, previewId: string, canvas: HTMLCanvasElement) => (_dispatch: AppDispatch, _getState: () => AppState) => {
    patternsService.pattern[id]
        ?.previewService.bindCanvas(previewId, canvas, PreviewCanvasType.Select);
};

export const bindChannelPreview = (id: string, previewId: string, canvas: HTMLCanvasElement) => (_dispatch: AppDispatch, _getState: () => AppState) => {
    console.log('bindChannelPreview', id, previewId);
    patternsService.pattern[id]
        ?.previewService.bindCanvas(previewId, canvas, PreviewCanvasType.Channel);
};

export const unbindPreview = (id: string, previewId: string) => (_dispatch: AppDispatch, _getState: () => AppState) => {
    console.log('unbindPreview', id, previewId);
    patternsService.pattern[id]
        ?.previewService.unbindCanvas(previewId);
};

export const updateImage = (options: UpdateOptions) => //: ThunkResult<UpdatePatternImageAction, AppState> =>
    (dispatch: AppDispatch, getState: () => AppState) => {

        const {
            id,
            imageData,
            emit = true,
            // blur,
            noHistory,
        } = options;

        const pattern = getState().patterns[id];
        const patternService = patternsService.pattern[id];
        // const tool = getState().tool.current;

        if (!pattern)
            return;

        if (!noHistory) {
            dispatch(pushHistory(id));
        }

        let resultImageData;

        if (imageData) {
            patternService.canvasService.setImageData(imageData);
            resultImageData = imageData; 
        } else {
            resultImageData = patternService.canvasService.getImageData();
        }

        dispatch({type: EPatternAction.UPDATE_IMAGE, imageData: resultImageData, id});

        //отправка в сокет если нужно
        emit && dispatch(sendImage(id));

        //обновление изображения выделения
        patternService
            .valuesService.update()
            .previewService.update();
        // dispatch(updateSelectionImage(id)); это не нужно ууже вроде

    };
export const editConfig = (id: string, config: PatternConfig) => (dispatch: AppDispatch) => {
    patternsService.pattern[id]
        .maskService.setEnabled(!!config.mask)
        .valuesService.updateMasked()
        .previewService.update();

    dispatch({type: EPatternAction.EDIT_CONFIG, id, config});
};

const canvasWidth = (id: string, requested: number) =>
    patternsService.pattern[id]?.canvasService.buffer?.width ?? requested

const canvasHeight = (id: string, requested: number) =>
    patternsService.pattern[id]?.canvasService.buffer?.height ?? requested

export const setWidth = (id: string, width: number) => (dispatch: AppDispatch, getState: () => AppState) => {
    patternsService.pattern[id]
        .setWidth(width, !getState().patterns[id].import?.params.fit);

    const next = canvasWidth(id, width)
    dispatch(setVideoWidth(id, next));
    dispatch({type: EPatternAction.SET_WIDTH, id, width: next});
    dispatch(pushHistory(id));
}
export const setHeight = (id: string, height: number) => (dispatch: AppDispatch, getState: () => AppState) => {
    patternsService.pattern[id]
        .setHeight(height, !getState().patterns[id].import?.params.fit);

    const next = canvasHeight(id, height)
    dispatch(setVideoHeight(id, next));
    dispatch({type: EPatternAction.SET_HEIGHT, id, height: next});
    dispatch(pushHistory(id));
}
export const doublePattern = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const state: AppState = getState();

    const pattern = state.patterns[id];

    const config = getPatternConfig(pattern, patternsService.pattern[id]);
    const params = getPatternParams(pattern);

    dispatch(addPattern(config, params));
};


export const copyPatternToClipboard = (id: string) => async (_dispatch: AppDispatch, getState: () => AppState) => {
    const patternService = patternsService.pattern[id];
    patternService.valuesService.update();

    (
        patternService.valuesService.selected
            ? imageDataToCanvas(getSelectedImageData(getState().patterns[id], false))
            : patternService.canvasService.canvas
    )?.toBlob((blob) => {
        blob && copyToClipboard(blob);
    });
};
