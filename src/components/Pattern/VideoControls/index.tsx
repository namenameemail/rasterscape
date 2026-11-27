import * as React from 'react'
import {connect, MapDispatchToProps, MapStateToProps} from 'react-redux'
import {AppState} from '../../../store'
import {
    setChangeFunction,
    setDevice,
    setEdgeMode,
    setMirrorMode,
    setCameraAxis,
    setStackSize,
    setStackType,
    startCamera,
    stopCamera,
    start,
    stop,
    startReceiving,
    stopReceiving,
    setVideoOffset,
    setVideoSourceType,
    setVideoSourcePattern,
    setVideoSourceFile,
    startFilePlaying,
    stopFilePlaying,
    setVideoVolumeView,
    setVideoVolumeGhost,
    setVideoVolumeBackground,
} from '../../../store/patterns/video/actions'
import {getChangeFunctionsSelectItemsVideo} from '../../../store/changeFunctions/selectors'
import './videoControls.scss'
import '../../_shared/File/inputFile.scss'
import {setCFHighlights, setCFTypeHighlights} from '../../../store/changeFunctionsHighlights'
import {withTranslation} from 'react-i18next'
import {VideoOffsetForm} from './VideoOffsetForm'
import {CameraAxis} from '../../../store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule'
import {getVideoState} from '../../../store/patterns/video/helpers'
import {VideoCubeControls} from './VideoCubeControls'
import {VideoSourceControls} from './VideoSourceControls'
import {VideoControlsActionProps, VideoControlsOwnProps, VideoControlsProps, VideoControlsStateProps} from './types'

export type {
    VideoControlsStateProps,
    VideoControlsActionProps,
    VideoControlsOwnProps,
    VideoControlsProps,
    VideoControlsState,
} from './types'

export const VideoControlsComponent = React.memo(function VideoControlsComponent(props: VideoControlsProps) {
    const {videoParams: params, patternId, setCameraAxis, setVideoOffset} = props

    const handleChangeSlitModeParam = (axis: CameraAxis) => {
        setCameraAxis(patternId, axis)
    }

    const handleChangeOffsetForm = (name: string, value: number) => {
        setVideoOffset(patternId, name, value)
    }

    return (
        <div className={'video-controls'}>
            <VideoSourceControls {...props} />
            <VideoCubeControls {...props} />
            <VideoOffsetForm
                patternId={patternId}
                cameraAxis={params.cameraAxis}
                onCameraAxisChange={handleChangeSlitModeParam}
                params={params}
                value={params.offset}
                onChange={handleChangeOffsetForm}
            />
        </div>
    )
})

const mapStateToProps: MapStateToProps<VideoControlsStateProps, VideoControlsOwnProps, AppState> = (state, {patternId}) => {
    const changeFunctionId = state.patterns[patternId]?.video?.params?.changeFunctionId
    const defaults = getVideoState().params
    const videoParams = {
        ...defaults,
        ...(state.patterns[patternId]?.video?.params ?? {}),
    }

    return {
        changeFunctionsSelectItems: getChangeFunctionsSelectItemsVideo(state),
        videoParams,
        changeFunctionParams: changeFunctionId
            ? state.changeFunctions.functions[changeFunctionId]?.params || null
            : null,
        videoDisabled:
            !!state.patterns[patternId]?.room?.value?.connected && !state.patterns[patternId]?.room?.value?.meDrawer,
        autoblur: state.hotkeys.autoblur,
        autofocus: state.hotkeys.autofocus,
    }
}

const mapDispatchToProps: MapDispatchToProps<VideoControlsActionProps, VideoControlsOwnProps> = {
    start,
    stop,
    startReceiving,
    stopReceiving,
    startCamera,
    stopCamera,
    setDevice,
    setCameraAxis,
    setEdgeMode,
    setMirrorMode,
    setStackType,
    setChangeFunction,
    setStackSize,
    setVideoOffset,
    setCFHighlights,
    setCFTypeHighlights,
    setVideoSourceType,
    setVideoSourcePattern,
    setVideoSourceFile,
    startFilePlaying,
    stopFilePlaying,
    setVideoVolumeView,
    setVideoVolumeGhost,
    setVideoVolumeBackground,
}

export const VideoControls = connect<VideoControlsStateProps, VideoControlsActionProps, VideoControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps,
)(withTranslation('common')(VideoControlsComponent))
