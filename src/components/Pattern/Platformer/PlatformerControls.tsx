import * as React from 'react'
import {connect, MapDispatchToProps, MapStateToProps} from 'react-redux'
import {WithTranslation, withTranslation} from 'react-i18next'
import {AppState} from '../../../store'
import {PlatformerBackgroundFit, PlatformerParams} from '../../../store/patterns/platformer/types'
import {getPlatformerState} from '../../../store/patterns/platformer/helpers'
import {
    setBackgroundFit,
    setBackgroundPattern,
    setCollisionAlphaThreshold,
    setGravity,
    setJumpForce,
    setMoveSpeed,
    setPlayerPattern,
    setPlayerSize,
    start,
    stop,
    setPlatformerAlwaysCook,
} from '../../../store/patterns/platformer/actions'
import {ButtonHK} from '../../_shared/buttons/hotkeyed/ButtonHK'
import {ButtonNumberCF} from '../../_shared/buttons/hotkeyed/ButtonNumberCF'
import {HoverPatternSelect} from '../HoverPatternSelect'
import {SelectDrop} from '../../_shared/buttons/complex/SelectDrop'
import {SelectButtonsEventData} from '../../_shared/buttons/complex/SelectButtons'
import {isEnum} from '../../Tools/isEnum'
import './platformerControls.scss'

export interface PlatformerControlsStateProps {
    platformerParams: PlatformerParams
    platformerDisabled: boolean
}

export interface PlatformerControlsActionProps {
    start(id: string): void
    stop(id: string): void
    setPlayerPattern(id: string, value: string | null): void
    setBackgroundPattern(id: string, value: string | null): void
    setPlayerSize(id: string, width: number, height: number): void
    setGravity(id: string, value: number): void
    setJumpForce(id: string, value: number): void
    setMoveSpeed(id: string, value: number): void
    setCollisionAlphaThreshold(id: string, value: number): void
    setBackgroundFit(id: string, value: PlatformerBackgroundFit): void
    setPlatformerAlwaysCook(id: string, value: boolean): void
}

export interface PlatformerControlsOwnProps {
    patternId: string
}

export interface PlatformerControlsProps
    extends PlatformerControlsStateProps,
        PlatformerControlsActionProps,
        PlatformerControlsOwnProps,
        WithTranslation {
}

const backgroundFitItems = Object.values(PlatformerBackgroundFit)

const playerWidthRange: [number, number] = [4, 128]
const playerHeightRange: [number, number] = [4, 128]
const gravityRange: [number, number] = [0, 3]
const jumpForceRange: [number, number] = [1, 30]
const moveSpeedRange: [number, number] = [1, 20]
const collisionThresholdRange: [number, number] = [1, 255]

export const PlatformerControlsComponent = React.memo(function PlatformerControlsComponent(props: PlatformerControlsProps) {
    const handleChangePlayingOn = () => {
        const {platformerParams, patternId, start, stop} = props
        platformerParams.playingOn
            ? stop(patternId)
            : start(patternId)
    }

    const handleChangeAlwaysCook = () => {
        const {platformerParams, patternId, setPlatformerAlwaysCook} = props
        setPlatformerAlwaysCook(patternId, !platformerParams.alwaysCook)
    }

    const handleSelectPlayerPattern = (value: string | null) => {
        props.setPlayerPattern(props.patternId, value)
    }

    const handleSelectBackgroundPattern = (value: string | null) => {
        props.setBackgroundPattern(props.patternId, value)
    }

    const handleChangeNumber = ({value, name}: { value: number; name: string }) => {
        const {patternId, platformerParams} = props

        switch (name) {
            case 'playerWidth':
                props.setPlayerSize(patternId, value, platformerParams.playerHeight)
                break
            case 'playerHeight':
                props.setPlayerSize(patternId, platformerParams.playerWidth, value)
                break
            case 'gravity':
                props.setGravity(patternId, value)
                break
            case 'jumpForce':
                props.setJumpForce(patternId, value)
                break
            case 'moveSpeed':
                props.setMoveSpeed(patternId, value)
                break
            case 'collisionAlphaThreshold':
                props.setCollisionAlphaThreshold(patternId, value)
                break
        }
    }

    const handleChangeBackgroundFit = (data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, PlatformerBackgroundFit)) return
        props.setBackgroundFit(props.patternId, data.value)
    }

    const backgroundFitGetValue = (id: PlatformerBackgroundFit) => id

    const backgroundFitGetText = (id: PlatformerBackgroundFit) => {
        return props.t('pattern.platformer.backgroundFit.' + id)
    }

    const {
        patternId,
        platformerParams,
        platformerDisabled,
        t,
    } = props

    const {
        playingOn,
        playerPatternId,
        backgroundPatternId,
        playerWidth,
        playerHeight,
        gravity,
        jumpForce,
        moveSpeed,
        collisionAlphaThreshold,
        backgroundFit,
    } = platformerParams

    return (
        <div className={'platformer-controls'}>
            <ButtonHK
                hkLabel={'pattern.hotkeysDescription.platformer.playingOn'}
                hkData1={patternId}
                path={`pattern.${patternId}.platformer.playingOn`}
                className={'platformer-toggle'}
                selected={playingOn}
                name={'playingOn'}
                disabled={platformerDisabled}
                onClick={handleChangePlayingOn}
            >
                {t('pattern.platformer.play')}
            </ButtonHK>

            <ButtonHK
                hkLabel={'pattern.hotkeysDescription.platformer.alwaysCook'}
                hkData1={patternId}
                path={`pattern.${patternId}.platformer.alwaysCook`}
                className={'platformer-toggle'}
                selected={!!platformerParams.alwaysCook}
                name={'alwaysCook'}
                disabled={platformerDisabled}
                onClick={handleChangeAlwaysCook}
            >
                {t('pattern.platformer.alwaysCook')}
            </ButtonHK>

            <HoverPatternSelect
                patternId={patternId}
                namePrefix="platformerPlayer"
                value={playerPatternId ?? null}
                onChange={handleSelectPlayerPattern}
            />

            <HoverPatternSelect
                patternId={patternId}
                namePrefix="platformerBackground"
                value={backgroundPatternId ?? null}
                onChange={handleSelectBackgroundPattern}
            />

            <div className={'platformer-controls-params'}>
                <ButtonNumberCF
                    integer
                    pres={0}
                    path={`patterns.${patternId}.platformer.params.playerWidth`}
                    hkLabel={'pattern.hotkeysDescription.platformer.playerWidth'}
                    hkData1={patternId}
                    name={'playerWidth'}
                    value={playerWidth}
                    range={playerWidthRange}
                    onChange={handleChangeNumber}
                />
                <ButtonNumberCF
                    integer
                    pres={0}
                    path={`patterns.${patternId}.platformer.params.playerHeight`}
                    hkLabel={'pattern.hotkeysDescription.platformer.playerHeight'}
                    hkData1={patternId}
                    name={'playerHeight'}
                    value={playerHeight}
                    range={playerHeightRange}
                    onChange={handleChangeNumber}
                />
                <ButtonNumberCF
                    pres={1}
                    path={`patterns.${patternId}.platformer.params.gravity`}
                    hkLabel={'pattern.hotkeysDescription.platformer.gravity'}
                    hkData1={patternId}
                    name={'gravity'}
                    value={gravity}
                    range={gravityRange}
                    onChange={handleChangeNumber}
                />
                <ButtonNumberCF
                    pres={0}
                    path={`patterns.${patternId}.platformer.params.jumpForce`}
                    hkLabel={'pattern.hotkeysDescription.platformer.jumpForce'}
                    hkData1={patternId}
                    name={'jumpForce'}
                    value={jumpForce}
                    range={jumpForceRange}
                    onChange={handleChangeNumber}
                />
                <ButtonNumberCF
                    pres={0}
                    path={`patterns.${patternId}.platformer.params.moveSpeed`}
                    hkLabel={'pattern.hotkeysDescription.platformer.moveSpeed'}
                    hkData1={patternId}
                    name={'moveSpeed'}
                    value={moveSpeed}
                    range={moveSpeedRange}
                    onChange={handleChangeNumber}
                />
                <ButtonNumberCF
                    integer
                    pres={0}
                    path={`patterns.${patternId}.platformer.params.collisionAlphaThreshold`}
                    hkLabel={'pattern.hotkeysDescription.platformer.collisionAlphaThreshold'}
                    hkData1={patternId}
                    name={'collisionAlphaThreshold'}
                    value={collisionAlphaThreshold}
                    range={collisionThresholdRange}
                    onChange={handleChangeNumber}
                />
            </div>

            <SelectDrop
                hkByValue={false}
                hkLabel={'pattern.hotkeysDescription.platformer.backgroundFit'}
                hkData1={patternId}
                className={'platformer-background-fit'}
                name={'backgroundFit'}
                value={backgroundFit}
                getValue={backgroundFitGetValue}
                getText={backgroundFitGetText}
                items={backgroundFitItems}
                onChange={handleChangeBackgroundFit}
            />
        </div>
    )
})

const mapStateToProps: MapStateToProps<PlatformerControlsStateProps, PlatformerControlsOwnProps, AppState> = (
    state,
    {patternId},
) => {
    const pattern = state.patterns[patternId]
    const room = pattern?.room?.value

    return {
        platformerParams: pattern?.platformer?.params ?? getPlatformerState().params,
        platformerDisabled: !!room?.connected && !room?.meDrawer,
    }
}

const mapDispatchToProps: MapDispatchToProps<PlatformerControlsActionProps, PlatformerControlsOwnProps> = {
    start,
    stop,
    setPlayerPattern,
    setBackgroundPattern,
    setPlayerSize,
    setGravity,
    setJumpForce,
    setMoveSpeed,
    setCollisionAlphaThreshold,
    setBackgroundFit,
    setPlatformerAlwaysCook,
}

export const PlatformerControls = connect(
    mapStateToProps,
    mapDispatchToProps,
)(withTranslation('common')(PlatformerControlsComponent))
