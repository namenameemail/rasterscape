// VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO

import { FunctionState } from "../../../utils/patterns/function";
import { ECFType } from "../../changeFunctions/types";
import { ECompositeOperation } from "../../compositeOperations";
import {
    EdgeMode,
    MirrorMode,
    CameraAxis,
    StackType,
} from '../_service/patternServices/PatternVideoService/ShaderVideoModule'
import { VideoOffset } from '../_service/patternServices/PatternVideoService/ShaderVideoModule/types'

export enum VideoSourceType {
    Camera = 'camera',
    Pattern = 'pattern',
    File = 'file',
}

export enum VolumeBackground {
    Black = 'black',
    White = 'white',
    Transparent = 'transparent',
    Random = 'random',
}

export interface VideoParams {
    cameraOn: boolean
    receivingOn: boolean
    updatingOn: boolean
    changeFunctionId: string
    stackSize: number
    offset: VideoOffset
    cameraAxis: CameraAxis
    edgeMode: EdgeMode
    stackType: StackType
    mirrorMode: MirrorMode
    device: MediaDeviceInfo
    sourceType: VideoSourceType
    sourcePatternId: string | null
    sourceFileName: string | null
    filePlaying: boolean
    fileLoopIn: number
    fileLoopOut: number
    alwaysCook: boolean
    volumeViewOn: boolean
    volumeGhost: number
    volumeBackground: VolumeBackground
}

export interface VideoValue {

}

export type VideoState = FunctionState<VideoValue, VideoParams>;
