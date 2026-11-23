import {createHistoryItem} from '../../../storage/historyFrameId';
import {PatternAction} from '../pattern/types';
import {sendImage} from '../room/actions';
import {AppDispatch, AppState} from '../../index';
import {isMeDrawer} from '../room/helpers';
import {HistoryState} from './types';
import {historyInit, historyPush, historyRedo, historyUndo} from './helpers';
import {patternsService} from '../../index';

export enum EHistoryAction {
    SET_HISTORY = 'pattern/history/set',
}

export interface PatternSetHistoryAction extends PatternAction {
    history: HistoryState
}

export const initHistory = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[id];
    const patternService = patternsService.pattern[id];
    if (!pattern?.history || !patternService) return

    const newHistory = historyInit(pattern.history, createHistoryItem(
        patternService.canvasService.getImageData(),
        patternService.maskService.getImageData(),
    ));

    dispatch({type: EHistoryAction.SET_HISTORY, id, history: newHistory});
};

export const pushHistory = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[id];
    const patternService = patternsService.pattern[id];
    if (!pattern?.history || !patternService) return

    const newHistory = historyPush(pattern.history, createHistoryItem(
        patternService.canvasService.getImageData(),
        patternService.maskService.getImageData(),
    ));

    dispatch({type: EHistoryAction.SET_HISTORY, id, history: newHistory});
};

export const undo = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[id];
    const patternService = patternsService.pattern[id];

    if (!pattern?.history || !patternService || !isMeDrawer(pattern.room?.value)) {
        return;
    }

    const history = historyUndo(pattern.history, createHistoryItem(
        patternService.canvasService.getImageData(),
        patternService.maskService.getImageData(),
    ));

    const canvasImage = history?.value.current.canvasImageData
    const maskImage = history?.value.current.maskImageData
    if (!history || !canvasImage || !maskImage) {
        return;
    }

    dispatch({type: EHistoryAction.SET_HISTORY, id, history});

    patternService
        .setCanvasAndMaskImageData(
            canvasImage,
            maskImage,
        );

    dispatch(sendImage(id));
};

export const redo = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[id];
    const patternService = patternsService.pattern[id];

    if (!pattern?.history || !patternService || !isMeDrawer(pattern.room?.value)) {
        return;
    }

    const history = historyRedo(pattern.history, createHistoryItem(
        patternService.canvasService.getImageData(),
        patternService.maskService.getImageData(),
    ));

    const canvasImage = history?.value.current.canvasImageData
    const maskImage = history?.value.current.maskImageData
    if (!history || !canvasImage || !maskImage) {
        return;
    }

    dispatch({type: EHistoryAction.SET_HISTORY, id, history});

    patternService
        .setCanvasAndMaskImageData(
            canvasImage,
            maskImage,
        );

    dispatch(sendImage(id));
};
