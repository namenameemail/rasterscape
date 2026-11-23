import { PatternReducer, reducePattern } from "../pattern/helpers";
import { PatternAction, PatternState } from "../pattern/types";
import {
    SetCFAction, SetCutOffsetAction, SetDepthAction, SetDeviceAction,
    SetEdgeModeAction, SetMirrorModeAction,
    SetSlitModeAction, SetStackSizeAction,
    SetStackTypeAction, SetVideoParamAction,
    SetVideoParamsAction,
    SetVideoSourcePatternAction, SetVideoSourceTypeAction, SetVideoSourceFileAction,
    SetVideoFileLoopRangeAction,
    SetVideoAlwaysCookAction,
    SetVideoVolumeViewAction,
    SetVideoVolumeGhostAction,
    SetVideoVolumeBackgroundAction,
} from './actions'
import { EVideoAction } from "./consts";
import { VideoParams, VideoSourceType } from "./types";
import { isVideoOffsetKey } from "./helpers";

const withVideo = <T extends PatternAction>(
    update: (params: VideoParams, action: T) => VideoParams,
): PatternReducer<T> => (pattern: PatternState, action) => {
    const video = pattern.video
    if (!video) return pattern
    return {
        ...pattern,
        video: {
            ...video,
            params: update(video.params, action),
        },
    }
}

const flag = (key: 'cameraOn' | 'updatingOn' | 'receivingOn' | 'filePlaying', value: boolean) =>
    withVideo<PatternAction>((params) => ({...params, [key]: value}))

export const videoReducers = {

    [EVideoAction.START_CAMERA]: reducePattern(flag('cameraOn', true)),
    [EVideoAction.STOP_CAMERA]: reducePattern(flag('cameraOn', false)),
    [EVideoAction.START_UPDATING]: reducePattern(flag('updatingOn', true)),
    [EVideoAction.STOP_UPDATING]: reducePattern(flag('updatingOn', false)),
    [EVideoAction.START_RECEIVING]: reducePattern(flag('receivingOn', true)),
    [EVideoAction.STOP_RECEIVING]: reducePattern(flag('receivingOn', false)),
    [EVideoAction.START_FILE_PLAYING]: reducePattern(flag('filePlaying', true)),
    [EVideoAction.STOP_FILE_PLAYING]: reducePattern(flag('filePlaying', false)),

    [EVideoAction.SET_VIDEO_PARAMS]: reducePattern(withVideo<SetVideoParamsAction>((_params, action) => action.value)),
    [EVideoAction.SET_VIDEO_OFFSET]: reducePattern(withVideo<SetVideoParamAction>((params, action) => {
        if (!isVideoOffsetKey(action.paramName) || typeof action.value !== 'number') return params
        return {
            ...params,
            offset: {
                ...params.offset,
                [action.paramName]: action.value,
            },
        }
    })),
    [EVideoAction.SET_DEVICE]: reducePattern(withVideo<SetDeviceAction>((params, action) => ({
        ...params,
        device: action.device,
    }))),
    [EVideoAction.SET_EDGE_MODE]: reducePattern(withVideo<SetEdgeModeAction>((params, action) => ({
        ...params,
        edgeMode: action.value,
    }))),
    [EVideoAction.SET_MIRROR_MODE]: reducePattern(withVideo<SetMirrorModeAction>((params, action) => ({
        ...params,
        mirrorMode: action.value,
    }))),
    [EVideoAction.SET_CAMERA_AXIS]: reducePattern(withVideo<SetSlitModeAction>((params, action) => ({
        ...params,
        cameraAxis: action.value,
    }))),
    [EVideoAction.SET_STACK_TYPE]: reducePattern(withVideo<SetStackTypeAction>((params, action) => ({
        ...params,
        stackType: action.value,
    }))),
    [EVideoAction.SET_CHANGE_FUNCTION]: reducePattern(withVideo<SetCFAction>((params, action) => ({
        ...params,
        changeFunctionId: action.value,
    }))),
    [EVideoAction.SET_STACK_SIZE]: reducePattern(withVideo<SetStackSizeAction>((params, action) => ({
        ...params,
        stackSize: action.value,
    }))),
    [EVideoAction.SET_DEPTH]: reducePattern(withVideo<SetDepthAction>((params, action) => ({
        ...params,
        depth: action.value,
    }))),
    [EVideoAction.SET_CUT_OFFSET]: reducePattern(withVideo<SetCutOffsetAction>((params, action) => ({
        ...params,
        cutOffset: action.value,
    }))),
    [EVideoAction.SET_VIDEO_SOURCE_TYPE]: reducePattern(withVideo<SetVideoSourceTypeAction>((params, action) => ({
        ...params,
        sourceType: action.value,
        sourcePatternId: action.value === VideoSourceType.Pattern ? params.sourcePatternId : null,
        sourceFileName: action.value === VideoSourceType.File ? params.sourceFileName : null,
        filePlaying: false,
        cameraOn: action.value === VideoSourceType.Camera ? params.cameraOn : false,
    }))),
    [EVideoAction.SET_VIDEO_SOURCE_PATTERN]: reducePattern(withVideo<SetVideoSourcePatternAction>((params, action) => ({
        ...params,
        sourcePatternId: action.value,
    }))),
    [EVideoAction.SET_VIDEO_SOURCE_FILE]: reducePattern(withVideo<SetVideoSourceFileAction>((params, action) => ({
        ...params,
        sourceFileName: action.value,
        filePlaying: false,
        fileLoopIn: 0,
        fileLoopOut: 1,
    }))),
    [EVideoAction.SET_FILE_LOOP_RANGE]: reducePattern(withVideo<SetVideoFileLoopRangeAction>((params, action) => ({
        ...params,
        fileLoopIn: action.loopIn,
        fileLoopOut: action.loopOut,
    }))),
    [EVideoAction.SET_ALWAYS_COOK]: reducePattern(withVideo<SetVideoAlwaysCookAction>((params, action) => ({
        ...params,
        alwaysCook: action.value,
    }))),
    [EVideoAction.SET_VOLUME_VIEW]: reducePattern(withVideo<SetVideoVolumeViewAction>((params, action) => ({
        ...params,
        volumeViewOn: action.value,
    }))),
    [EVideoAction.SET_VOLUME_GHOST]: reducePattern(withVideo<SetVideoVolumeGhostAction>((params, action) => ({
        ...params,
        volumeGhost: action.value,
    }))),
    [EVideoAction.SET_VOLUME_BACKGROUND]: reducePattern(withVideo<SetVideoVolumeBackgroundAction>((params, action) => ({
        ...params,
        volumeBackground: action.value,
    }))),
};
