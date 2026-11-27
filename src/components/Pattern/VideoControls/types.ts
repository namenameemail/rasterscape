import {VideoParams, VideoSourceType, VolumeBackground} from '../../../store/patterns/video/types'
import {ChangeFunctionConstants, ECFType} from '../../../store/changeFunctions/types'
import {WithTranslation} from 'react-i18next'
import {CameraAxis, EdgeMode, MirrorMode, StackType} from '../../../store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule'

export interface VideoControlsStateProps {
    videoParams: VideoParams
    changeFunctionsSelectItems: ChangeFunctionConstants[]
    videoDisabled: boolean
    changeFunctionParams: any
    autoblur: boolean
    autofocus: boolean
}

export interface VideoControlsActionProps {
    start(id: string): void
    stop(id: string): void
    startReceiving(id: string): void
    stopReceiving(id: string): void
    startCamera(id: string): void
    stopCamera(id: string): void
    setCFHighlights(cfName?: string): void
    setCFTypeHighlights(cfType?: ECFType[]): void
    setDevice(id: string, value: MediaDeviceInfo): void
    setCameraAxis(id: string, value: CameraAxis): void
    setEdgeMode(id: string, value: EdgeMode): void
    setMirrorMode(id: string, value: MirrorMode): void
    setStackType(id: string, value: StackType): void
    setChangeFunction(id: string, value: string | null): void
    setStackSize(id: string, value: number): void
    setVideoOffset(id: string, name: string, value: number): void
    setVideoSourceType(id: string, value: VideoSourceType): void
    setVideoSourcePattern(id: string, value: string | null): void
    setVideoSourceFile(id: string, file: File | null): void
    startFilePlaying(id: string): void
    stopFilePlaying(id: string): void
    setVideoVolumeView(id: string, value: boolean): void
    setVideoVolumeGhost(id: string, value: number): void
    setVideoVolumeBackground(id: string, value: VolumeBackground): void
}

export interface VideoControlsOwnProps {
    patternId: string
}

export interface VideoControlsProps extends VideoControlsStateProps, VideoControlsActionProps, VideoControlsOwnProps, WithTranslation {
}

export interface VideoControlsState {
    pause: boolean
}
