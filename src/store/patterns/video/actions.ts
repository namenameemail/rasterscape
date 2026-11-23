import { PatternAction } from "../pattern/types";
import { VideoParams, VideoSourceType, VolumeBackground } from "./types";
import { getVideoState, isVideoOffsetKey } from "./helpers";
import { AppState, patternsService } from "../../index";
import 'p5/lib/addons/p5.dom';
import { updateImage } from "../pattern/actions";
import { Action } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { EVideoAction } from "./consts";
import { addCfToPatternDependency, removeCfToPatternDependency } from "../../dependencies";
import {
    EdgeMode,
    MirrorMode,
    CameraAxis,
    StackType,
} from '../_service/patternServices/PatternVideoService/ShaderVideoModule'
import { depthPatternIdsForCf, syncPatternCook, syncPatternsCook } from '../cook/syncCook';
import { profileDebug } from '../../../utils/profileDebug';

export interface SetVideoParamsAction extends PatternAction {
    value: VideoParams
}

export interface SetVideoParamAction extends PatternAction {
    paramName: string
    value: unknown
}

type AppDispatch = ThunkDispatch<AppState, undefined, Action>

export type SetDeviceAction = PatternAction & { device: MediaDeviceInfo };
export type SetEdgeModeAction = PatternAction & { value: EdgeMode };
export type SetMirrorModeAction = PatternAction & { value: MirrorMode };
export type SetSlitModeAction = PatternAction & { value: CameraAxis };
export type SetStackTypeAction = PatternAction & { value: StackType };
export type SetCFAction = PatternAction & { value: string };
export type SetStackSizeAction = PatternAction & { value: number };
export type SetCutOffsetAction = PatternAction & { value: number };
export type SetDepthAction = PatternAction & { value: number };
export type SetVideoSourceTypeAction = PatternAction & { value: VideoSourceType };
export type SetVideoSourcePatternAction = PatternAction & { value: string | null };
export type SetVideoSourceFileAction = PatternAction & { value: string | null };
export type SetVideoFileLoopRangeAction = PatternAction & { loopIn: number; loopOut: number };
export type SetVideoAlwaysCookAction = PatternAction & { value: boolean };
export type SetVideoVolumeViewAction = PatternAction & { value: boolean };
export type SetVideoVolumeGhostAction = PatternAction & { value: number };
export type SetVideoVolumeBackgroundAction = PatternAction & { value: VolumeBackground };

export const setDevice = (id: string, device: MediaDeviceInfo) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_DEVICE,
        id,
        device
    });
    patternsService.pattern[id].videoService.setDevice(device);
};

export const startCamera = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {

    dispatch({ type: EVideoAction.START_CAMERA, id });

    const pattern = getState().patterns[id];
    if (!pattern?.video) return

    patternsService.pattern[id].videoService
        .initCamera({
            width: pattern.width,
            height: pattern.height,
            device: pattern.video.params.device
        })
        .startCamera();
};

export const stopCamera = (id: string) => (dispatch: AppDispatch, _getState: () => AppState) => {

    dispatch({ type: EVideoAction.STOP_CAMERA, id });
    patternsService.pattern[id].videoService.stopCamera();
};

const isVideoLive = (params?: VideoParams | null) =>
    !!(params?.updatingOn || params?.receivingOn)

const syncVideoCook = (state: AppState, id: string) => {
    const params = state.patterns[id]?.video?.params
    syncPatternsCook(
        id,
        params?.sourcePatternId,
        ...depthPatternIdsForCf(state, params?.changeFunctionId),
    )
}

const ensureVideoReady = async (dispatch: AppDispatch, getState: () => AppState, patternId: string) => {
    const pattern = getState().patterns[patternId]
    const params = pattern?.video?.params
    if (!pattern || !params) return
    const patternService = patternsService.pattern[patternId]
    const {
        edgeMode,
        cameraAxis,
        stackType,
        mirrorMode,
        stackSize,
        offset,
        sourceType,
        sourcePatternId,
        filePlaying,
        sourceFileName,
        changeFunctionId,
    } = params

    profileDebug('video', 'file.action.ensure', {
        patternId,
        sourceType,
        sourceFileName,
        filePlaying,
        width: pattern.width,
        height: pattern.height,
    })

    dispatch(updateImage({
        id: patternId,
        noHistory: false,
        emit: false,
    }))

    patternService.previewService.autoUpdate(true)

    ;(await patternService.videoService
        .init({
            width: pattern.width,
            height: pattern.height,
            stackSize,
            edgeMode,
            cameraAxis,
            stackType,
            mirrorMode,
            offset,
        }))
        .setSourceType(sourceType)
        .setSourcePatternId(sourcePatternId)
        .setChangeFunction(changeFunctionId)

    if (changeFunctionId) {
        dispatch(addCfToPatternDependency(changeFunctionId, patternId))
    }

    if (sourceType === VideoSourceType.File) {
        const ready = await patternService.videoService.ensureSourceFile()
        profileDebug('video', 'file.action.ensure.file', { patternId, ready })
        if (!ready) {
            dispatch({
                type: EVideoAction.SET_VIDEO_SOURCE_FILE,
                id: patternId,
                value: null,
            })
        } else if (filePlaying) {
            await patternService.videoService.playSourceFile()
        }
    }
}

const teardownVideo = (dispatch: AppDispatch, getState: () => AppState, id: string) => {
    const pattern = getState().patterns[id]
    profileDebug('video', 'file.action.teardown', {
        id,
        sourceType: pattern?.video?.params?.sourceType,
        filePlaying: pattern?.video?.params?.filePlaying,
    })

    dispatch(updateImage({
        id,
        noHistory: true,
        emit: true,
    }))

    patternsService.pattern[id].videoService.stop()
    patternsService.pattern[id].previewService.autoUpdate(false)
    patternsService.pattern[id].valuesService.update()
    syncVideoCook(getState(), id)
}

export const start = (patternId: string) => async (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[patternId]
    const patternService = patternsService.pattern[patternId]

    if (pattern.room?.value?.connected && !pattern.room?.value?.meDrawer)
        return

    if (!isVideoLive(pattern?.video?.params) && !patternService.videoService.isCooking()) {
        await ensureVideoReady(dispatch, getState, patternId)
    }

    dispatch({ type: EVideoAction.START_UPDATING, id: patternId })
    syncVideoCook(getState(), patternId)
}

export const stop = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    dispatch({ type: EVideoAction.STOP_UPDATING, id })
    if (getState().patterns[id]?.video?.params?.receivingOn) {
        syncVideoCook(getState(), id)
        return
    }
    teardownVideo(dispatch, getState, id)
}

export const startReceiving = (patternId: string) => async (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[patternId]
    const patternService = patternsService.pattern[patternId]

    if (pattern.room?.value?.connected && !pattern.room?.value?.meDrawer)
        return

    if (!isVideoLive(pattern?.video?.params) && !patternService.videoService.isCooking()) {
        await ensureVideoReady(dispatch, getState, patternId)
    }

    dispatch({ type: EVideoAction.START_RECEIVING, id: patternId })
    syncVideoCook(getState(), patternId)
}

export const stopReceiving = (id: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    dispatch({ type: EVideoAction.STOP_RECEIVING, id })
    if (getState().patterns[id]?.video?.params?.updatingOn) {
        syncVideoCook(getState(), id)
        return
    }
    teardownVideo(dispatch, getState, id)
}

export const setEdgeMode = (id: string, value: EdgeMode) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_EDGE_MODE,
        id,
        value
    });

    patternsService.pattern[id].videoService.setEdgeMode(value);
};

export const setMirrorMode = (id: string, value: MirrorMode) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_MIRROR_MODE,
        id,
        value
    });

    patternsService.pattern[id].videoService.setMirrorMode(value);
};

export const setCameraAxis = (id: string, value: CameraAxis) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_CAMERA_AXIS,
        id,
        value
    });

    patternsService.pattern[id].videoService.setCameraAxis(value);
};
export const setStackType = (id: string, value: StackType) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_STACK_TYPE,
        id,
        value
    });

    patternsService.pattern[id].videoService.setStackType(value);
};

export const setChangeFunction = (id: string, changeFunctionId: string) => (dispatch: AppDispatch, getState: () => AppState) => {
    const prevCfId = patternsService.pattern[id].videoService.changeFunctionId;
    const prevDepthIds = depthPatternIdsForCf(getState(), prevCfId);

    dispatch({
        type: EVideoAction.SET_CHANGE_FUNCTION,
        id,
        value: changeFunctionId
    });

    if (prevCfId) dispatch(removeCfToPatternDependency(prevCfId, id));

    patternsService.pattern[id].videoService.setChangeFunction(changeFunctionId);

    changeFunctionId && dispatch(addCfToPatternDependency(changeFunctionId, id));

    syncPatternsCook(id, ...prevDepthIds, ...depthPatternIdsForCf(getState(), changeFunctionId));
};

export const setStackSize = (id: string, value: number) => (dispatch: AppDispatch, _getState: () => AppState) => {
    dispatch({
        type: EVideoAction.SET_STACK_SIZE,
        id,
        value
    });

    patternsService.pattern[id].videoService.setStackSize(value);
};

export const setSize = (_id: string, _width?: number, _height?: number) => (_dispatch: AppDispatch) => {
};

export const setVideoWidth = (_id: string, _width?: number) => (_dispatch: AppDispatch) => {
};

export const setVideoHeight = (_id: string, _height?: number) => (_dispatch: AppDispatch) => {
};

export const setVideoOffset = (id: string, paramName: string, value: number) => (dispatch: AppDispatch) => {
    if (!isVideoOffsetKey(paramName)) return
    dispatch({
        type: EVideoAction.SET_VIDEO_OFFSET,
        id,
        value,
        paramName
    });

    patternsService.pattern[id].videoService.setOffset(paramName, value);
};

export const setVideoSourceType = (id: string, value: VideoSourceType) => (dispatch: AppDispatch, getState: () => AppState) => {
    const pattern = getState().patterns[id];
    const videoParams = pattern?.video?.params ?? getVideoState().params;
    const prevSource = videoParams.sourcePatternId;

    if (value !== VideoSourceType.Camera && videoParams.cameraOn) {
        dispatch(stopCamera(id));
    }

    if (value !== VideoSourceType.File) {
        patternsService.pattern[id].videoService.clearSourceFile();
    }

    dispatch({
        type: EVideoAction.SET_VIDEO_SOURCE_TYPE,
        id,
        value,
    });

    const nextPatternId = value === VideoSourceType.Pattern ? videoParams.sourcePatternId : null;

    patternsService.pattern[id].videoService
        .setSourceType(value)
        .setSourcePatternId(nextPatternId);

    syncPatternsCook(id, prevSource, nextPatternId);
};

export const setVideoSourcePattern = (id: string, sourcePatternId: string | null) => (dispatch: AppDispatch, getState: () => AppState) => {
    const prevSource = getState().patterns[id]?.video?.params?.sourcePatternId;

    dispatch({
        type: EVideoAction.SET_VIDEO_SOURCE_PATTERN,
        id,
        value: sourcePatternId,
    });

    patternsService.pattern[id].videoService.setSourcePatternId(sourcePatternId);

    syncPatternsCook(id, prevSource, sourcePatternId);
};

export const setVideoSourceFile = (id: string, file: File | null) => async (dispatch: AppDispatch) => {
    const videoService = patternsService.pattern[id].videoService;
    profileDebug('video', 'file.action.setFile', {
        id,
        name: file?.name ?? null,
        size: file?.size ?? null,
        type: file?.type ?? null,
    });
    if (!file) {
        videoService.clearSourceFile();
        dispatch({
            type: EVideoAction.SET_VIDEO_SOURCE_FILE,
            id,
            value: null,
        });
        return;
    }

    await videoService.setSourceFile(file);
    dispatch({
        type: EVideoAction.SET_VIDEO_SOURCE_FILE,
        id,
        value: file.name,
    });
    profileDebug('video', 'file.action.setFile.done', {
        id,
        name: file.name,
        ready: videoService.hasSourceFile(),
    });
};

export const startFilePlaying = (id: string) => async (dispatch: AppDispatch) => {
    const videoService = patternsService.pattern[id]?.videoService;
    profileDebug('video', 'file.action.play', {
        id,
        hasSource: !!videoService?.hasSourceFile(),
    });
    if (!videoService) {
        return;
    }
    const ready = await videoService.ensureSourceFile();
    if (!ready) {
        profileDebug('video', 'file.action.play.abortNoSource', { id });
        dispatch({
            type: EVideoAction.SET_VIDEO_SOURCE_FILE,
            id,
            value: null,
        });
        return;
    }
    const ok = await videoService.playSourceFile();
    if (!ok) {
        profileDebug('video', 'file.action.play.abortFailed', { id });
        return;
    }
    dispatch({ type: EVideoAction.START_FILE_PLAYING, id });
    profileDebug('video', 'file.action.play.dispatched', { id });
};

export const stopFilePlaying = (id: string) => (dispatch: AppDispatch) => {
    profileDebug('video', 'file.action.pause', { id });
    dispatch({ type: EVideoAction.STOP_FILE_PLAYING, id });
    patternsService.pattern[id]?.videoService.pauseSourceFile();
};

export const setVideoFileLoopRange = (id: string, loopIn: number, loopOut: number) => (dispatch: AppDispatch) => {
    dispatch({
        type: EVideoAction.SET_FILE_LOOP_RANGE,
        id,
        loopIn,
        loopOut,
    });
    patternsService.pattern[id]?.videoService.setSourceFileLoopRange(loopIn, loopOut);
};

export const setVideoAlwaysCook = (id: string, value: boolean) => (dispatch: AppDispatch) => {
    dispatch({
        type: EVideoAction.SET_ALWAYS_COOK,
        id,
        value,
    });
    syncPatternCook(id);
};

export const setVideoVolumeView = (id: string, value: boolean) => (dispatch: AppDispatch) => {
    dispatch({
        type: EVideoAction.SET_VOLUME_VIEW,
        id,
        value,
    });
};

export const setVideoVolumeGhost = (id: string, value: number) => (dispatch: AppDispatch) => {
    dispatch({
        type: EVideoAction.SET_VOLUME_GHOST,
        id,
        value,
    });
};

export const setVideoVolumeBackground = (id: string, value: VolumeBackground) => (dispatch: AppDispatch) => {
    dispatch({
        type: EVideoAction.SET_VOLUME_BACKGROUND,
        id,
        value,
    });
};