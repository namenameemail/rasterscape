import * as React from 'react'
import {VideoSourceType} from '../../../store/patterns/video/types'
import {SelectDrop} from '../../_shared/buttons/complex/SelectDrop'
import {patternsService} from '../../../store'
import {SelectButtonsEventData} from '../../_shared/buttons/complex/SelectButtons'
import {isEnum} from '../../Tools/isEnum'
import {ButtonHK} from '../../_shared/buttons/hotkeyed/ButtonHK'
import {SelectVideoDevice} from 'bbuutoonnss'
import {HoverPatternSelect} from '../HoverPatternSelect'
import {VideoTimeline} from './VideoTimeline'
import {VideoControlsProps} from './types'

const sourceTypeItems = Object.values(VideoSourceType)
const sourceTypeGetValue = (id: VideoSourceType) => id

export const VideoSourceControls = React.memo(function VideoSourceControls(props: VideoControlsProps) {
    const {
        videoParams: params,
        patternId,
        videoDisabled,
        t,
        startCamera,
        stopCamera,
        startFilePlaying,
        stopFilePlaying,
        setDevice,
        setVideoSourceType,
        setVideoSourcePattern,
        setVideoSourceFile,
    } = props
    const {cameraOn, sourceType, sourcePatternId, sourceFileName, filePlaying} = params
    const isCameraSource = sourceType === VideoSourceType.Camera
    const isPatternSource = sourceType === VideoSourceType.Pattern
    const isFileSource = sourceType === VideoSourceType.File

    const handleChangeCameraOnParam = React.useCallback(() => {
        cameraOn ? stopCamera(patternId) : startCamera(patternId)
    }, [cameraOn, stopCamera, patternId, startCamera])

    const handleChangeFilePlaying = React.useCallback(() => {
        filePlaying ? stopFilePlaying(patternId) : startFilePlaying(patternId)
    }, [filePlaying, stopFilePlaying, patternId, startFilePlaying])

    const handleChangeSourceType = React.useCallback((data: SelectButtonsEventData) => {
        if (!isEnum(data.value, VideoSourceType)) return
        setVideoSourceType(patternId, data.value)
    }, [setVideoSourceType, patternId])

    const handleSelectSourcePattern = React.useCallback((value: string | null) => {
        setVideoSourcePattern(patternId, value)
    }, [setVideoSourcePattern, patternId])

    const handleSelectSourceFile = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null
        setVideoSourceFile(patternId, file)
        e.target.value = ''
    }, [setVideoSourceFile, patternId])

    const handleDeviceSelect = React.useCallback((device: MediaDeviceInfo) => {
        setDevice(patternId, device)
    }, [setDevice, patternId])

    const sourceTypeGetText = React.useCallback((id: VideoSourceType) => t('pattern.video.sourceType.' + id), [t])

    return (
        <>
            <div className={'video-controls-source'}>
                <SelectDrop
                    hkByValue={false}
                    hkLabel={'pattern.hotkeysDescription.video.sourceType'}
                    hkData1={patternId}
                    className={'video-source-type'}
                    name={'sourceType'}
                    value={sourceType}
                    getValue={sourceTypeGetValue}
                    getText={sourceTypeGetText}
                    items={sourceTypeItems}
                    onChange={handleChangeSourceType}
                />
                {isCameraSource && (
                    <>
                        <SelectVideoDevice
                            className={'select-device'}
                            value={params.device?.deviceId}
                            onSelect={handleDeviceSelect}
                        />
                        <ButtonHK
                            hkLabel={'pattern.hotkeysDescription.video.cameraOn'}
                            hkData1={patternId}
                            path={`pattern.${patternId}.video.cameraOn`}
                            className={'video-toggle'}
                            selected={cameraOn}
                            name={'cameraOn'}
                            disabled={videoDisabled || !params.device?.deviceId}
                            onClick={handleChangeCameraOnParam}
                        >
                            {t('pattern.video.cameraOn')}
                        </ButtonHK>
                    </>
                )}
                {isPatternSource && (
                    <HoverPatternSelect
                        patternId={patternId}
                        namePrefix="videoSource"
                        value={sourcePatternId ?? null}
                        allowSelf
                        onChange={handleSelectSourcePattern}
                    />
                )}
                {isFileSource && (
                    <div className={'input-file video-source-file'}>
                        <input
                            type="file"
                            accept="video/*"
                            id={`${patternId}-video-source-file`}
                            name={`${patternId}-video-source-file`}
                            onChange={handleSelectSourceFile}
                        />
                        <label htmlFor={`${patternId}-video-source-file`}>
                            {sourceFileName || t('pattern.video.loadFile')}
                        </label>
                    </div>
                )}
            </div>
            {isFileSource && (
                <div className={'video-controls-playback'}>
                    <ButtonHK
                        hkLabel={'pattern.hotkeysDescription.video.filePlaying'}
                        hkData1={patternId}
                        path={`pattern.${patternId}.video.filePlaying`}
                        className={'video-file-play'}
                        selected={!!filePlaying}
                        name={'filePlaying'}
                        disabled={videoDisabled || !sourceFileName}
                        onClick={handleChangeFilePlaying}
                    >
                        <span className={'video-file-play-icon'} />
                    </ButtonHK>
                    <VideoTimeline
                        patternId={patternId}
                        videoService={patternsService.pattern[patternId]?.videoService}
                        disabled={videoDisabled || !sourceFileName}
                    />
                </div>
            )}
        </>
    )
})
