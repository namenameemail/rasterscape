import {VideoSourceType, VolumeBackground} from '../../../store/patterns/video/types'
import {SelectDrop} from '../../_shared/buttons/complex/SelectDrop'
import {ChangeFunctionConstants, ECFType} from '../../../store/changeFunctions/types'
import {SelectButtonsEventData} from '../../_shared/buttons/complex/SelectButtons'
import {isEnum} from '../../Tools/isEnum'
import {ButtonHK} from '../../_shared/buttons/hotkeyed/ButtonHK'
import {Translations} from '../../../store/language/helpers'
import {LabelFormatter} from '../../../store/hotkeys/label-formatters'
import {BlurEnterNumberInput} from 'bbuutoonnss'
import {ButtonNumberCF} from '../../_shared/buttons/hotkeyed/ButtonNumberCF'
import {VideoControlsProps} from './types'

const availableCFTypes = [ECFType.FXY, ECFType.DEPTH]

const inputNumberProps = {
    min: 0,
    max: Number.MAX_SAFE_INTEGER,
    step: 1,
}

const volumeGhostRange: [number, number] = [0, 1]
const volumeGhostValueText = (value: number) => value.toFixed(3)
const volumeBackgroundItems = Object.values(VolumeBackground)

export const VideoCubeControls = (props: VideoControlsProps) => {
    const {
        changeFunctionsSelectItems,
        videoParams: params,
        patternId,
        videoDisabled,
        t,
        autoblur,
        autofocus,
        start,
        stop,
        startReceiving,
        stopReceiving,
        setStackSize,
        setChangeFunction,
        setCFHighlights,
        setCFTypeHighlights,
        setVideoVolumeView,
        setVideoVolumeGhost,
        setVideoVolumeBackground,
    } = props
    const {receivingOn, updatingOn, sourceType, sourcePatternId, sourceFileName} = params
    const isPatternSource = sourceType === VideoSourceType.Pattern
    const isFileSource = sourceType === VideoSourceType.File
    const receiveDisabled = videoDisabled
        || (isPatternSource && !sourcePatternId)
        || (isFileSource && !sourceFileName)

    const handleChangeUpdatingOnParam = () => {
        updatingOn ? stop(patternId) : start(patternId)
    }

    const handleChangeReceivingOnParam = () => {
        receivingOn ? stopReceiving(patternId) : startReceiving(patternId)
    }

    const handleChangeVolumeView = () => {
        setVideoVolumeView(patternId, !params.volumeViewOn)
    }

    const handleChangeVolumeGhost = ({value}: {value: number}) => {
        setVideoVolumeGhost(patternId, value)
    }

    const handleChangeVolumeBackground = (data: SelectButtonsEventData) => {
        if (!isEnum(data.value, VolumeBackground)) return
        setVideoVolumeBackground(patternId, data.value)
    }

    const volumeBackgroundGetValue = (id: VolumeBackground) => id
    const volumeBackgroundGetText = (id: VolumeBackground) => t('pattern.video.volumeBackground.' + id)

    const handleChangeChangeFunction = (data: SelectButtonsEventData) => {
        if (typeof data.value !== 'string') return
        setChangeFunction(patternId, data.value)
    }

    const handleChangeStackSize = (value: number | undefined) => {
        if (typeof value !== 'number') return
        setStackSize(patternId, value)
    }

    const handleCFValueMouseEnter = () => {
        if (!changeFunctionsSelectItems.length)
            setCFTypeHighlights(availableCFTypes)
    }
    const handleCFValueMouseLeave = () => {
        setCFTypeHighlights()
    }

    const handleCFMouseEnter = (data: SelectButtonsEventData) => {
        const item = data?.value
        if (!item || typeof item !== 'object' || !('id' in item) || typeof item.id !== 'string') return
        setCFHighlights(item.id)
    }
    const handleCFMouseLeave = () => {
        setCFHighlights()
    }

    const cfGetValue = (item: ChangeFunctionConstants) => item.id
    const cfGetText = (item: ChangeFunctionConstants) => Translations.cfName(t)(item)

    return (
        <div className={'video-controls-cube-params'}>
            <BlurEnterNumberInput
                className={'input-number stack-size-input-number'}
                changeOnBlur
                changeOnEnter
                onMouseEnter={(e) => { if (autofocus) e.currentTarget.focus() }}
                onMouseLeave={(e) => { if (autoblur) e.currentTarget.blur() }}
                onChange={handleChangeStackSize}
                value={params.stackSize}
                {...inputNumberProps}
            />
            <div className={'video-receive-update'}>
                <ButtonHK
                    hkLabel={'pattern.hotkeysDescription.video.receivingOn'}
                    hkData1={patternId}
                    path={`pattern.${patternId}.video.receivingOn`}
                    className={'video-toggle video-toggle-half'}
                    selected={!!receivingOn}
                    name={'receivingOn'}
                    disabled={receiveDisabled}
                    onClick={handleChangeReceivingOnParam}
                >
                    {t('pattern.video.receive')}
                </ButtonHK>
                <ButtonHK
                    hkLabel={'pattern.hotkeysDescription.video.updatingOn'}
                    hkData1={patternId}
                    path={`pattern.${patternId}.video.updatingOn`}
                    className={'video-toggle video-toggle-half'}
                    selected={updatingOn}
                    name={'updatingOn'}
                    disabled={videoDisabled}
                    onClick={handleChangeUpdatingOnParam}
                >
                    {t('pattern.video.update')}
                </ButtonHK>
            </div>
            <SelectDrop
                hkByValue={false}
                hkLabel={'pattern.hotkeysDescription.video.cutFunction'}
                hkLabelFormatter={LabelFormatter.ChangeFunction}
                hkData1={patternId}
                className={'cut-function'}
                nullAble
                nullText={'-'}
                onValueMouseEnter={handleCFValueMouseEnter}
                onValueMouseLeave={handleCFValueMouseLeave}
                onItemMouseEnter={handleCFMouseEnter}
                onItemMouseLeave={handleCFMouseLeave}
                name={'changeFunctionId'}
                value={params.changeFunctionId}
                getText={cfGetText}
                getValue={cfGetValue}
                items={changeFunctionsSelectItems}
                onChange={handleChangeChangeFunction}
            />
            <ButtonHK
                hkLabel={'pattern.hotkeysDescription.video.volumeView'}
                hkData1={patternId}
                path={`pattern.${patternId}.video.volumeViewOn`}
                className={'video-toggle'}
                selected={!!params.volumeViewOn}
                name={'volumeViewOn'}
                disabled={videoDisabled}
                onClick={handleChangeVolumeView}
            >
                {t('pattern.video.volumeView')}
            </ButtonHK>
            <ButtonNumberCF
                className={'video-volume-ghost'}
                pres={3}
                valueD={1000}
                precisionGain={5}
                getText={volumeGhostValueText}
                path={`patterns.${patternId}.video.params.volumeGhost`}
                hkLabel={'pattern.hotkeysDescription.video.volumeGhost'}
                hkData1={patternId}
                value={typeof params.volumeGhost === 'number' ? params.volumeGhost : 0.015}
                name={'volumeGhost'}
                onChange={handleChangeVolumeGhost}
                range={volumeGhostRange}
                disabled={videoDisabled}
            />
            <SelectDrop
                hkByValue={false}
                hkLabel={'pattern.hotkeysDescription.video.volumeBackground'}
                hkData1={patternId}
                className={'volume-background'}
                name={'volumeBackground'}
                value={params.volumeBackground ?? VolumeBackground.Black}
                getValue={volumeBackgroundGetValue}
                getText={volumeBackgroundGetText}
                items={volumeBackgroundItems}
                onChange={handleChangeVolumeBackground}
            />
        </div>
    )
}
