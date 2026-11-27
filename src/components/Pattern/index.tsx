import * as React from "react";
import "../../styles/pattern.scss";
import {HistoryControls} from "./HistoryControls";
import {Area} from "../Area";
import {InputNumber} from "../_shared/inputs/InputNumber";
import {RotationControls} from "./Rotating/RotatingControls";
import {RepeatingControls} from "./Repeating/RepeatingControls";
import {SelectionControls} from "./SelectionControls";
import {MaskParams} from "../../store/patterns/mask/types";
import {RotationValue} from "../../store/patterns/rotating/types";
import {ImportParams} from "../../store/patterns/import/types";
import {PatternConfig} from "../../store/patterns/pattern/types";
import {Segments, SelectionState} from "../../store/patterns/selection/types";
import {getSelectionState} from "../../store/patterns/selection/helpers";
import {VideoControls} from "./VideoControls";
import {withTranslation, WithTranslation} from "react-i18next";
import {File} from "../_shared/File/File";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {bindMaskCanvas} from "../../store/patterns/mask/actions";
import {bindCanvas, doublePattern, editConfig} from "../../store/patterns/pattern/actions";
import {setImportParams} from "../../store/patterns/import/actions";
import {RoomControls} from "./Room/RoomControls";
import {BlurControls} from "./Blur/BlurControls";
import {PlatformerControls} from "./Platformer/PlatformerControls";
import '../../styles/inputNumber.scss';
import {createPatternFromSelection, cutPatternBySelection} from "../../store/patterns/selection/actions";
import {ButtonHK} from "../_shared/buttons/hotkeyed/ButtonHK";
import {setDemonstrationEnabled} from "../../store/patterns/demonstration/actions";
import {MaskControls} from "./Mask/MaskControls";
import {DragAndDrop} from "../_shared/File/DragAndDrop/DragAndDrop";
import {readImageFile} from "../_shared/File/helpers";
import {setDrawer} from "../../store/patterns/room/actions";
import {DeleteButton} from "../_shared/buttons/complex/DeleteButton/DeleteButton";
import {HiddenScroll} from "../_shared/HiddenScroll";
import {ButtonSelectEventData} from "../_shared/buttons/simple/ButtonSelect";
import {PatternErrorBoundary} from "./PatternErrorBoundary";

export interface PatternComponentStateProps {

    error?: any
    config: PatternConfig
    selection: SelectionState

    maskParams?: MaskParams
    rotation?: RotationValue
    importParams: ImportParams

    height: number
    width: number

    meDrawer: boolean

    demonstration: boolean

    persistDrawer: boolean

    autofocus: boolean
    autoblur: boolean
}

export interface PatternComponentActionProps {

    editConfig(id: string, config: PatternConfig): void

    setImportParams(id: string, value: ImportParams): void

    doublePattern(id: string): void

    createPatternFromSelection(id: string): void

    cutPatternBySelection(id: string): void

    setDemonstrationEnabled(id: string, enabled: boolean): void

    setDrawer(patternId: string, persist?: boolean): void

    bindCanvas(patternId: string, canvas?: HTMLCanvasElement): void

    bindMaskCanvas(patternId: string, canvas?: HTMLCanvasElement): void
}

export interface PatternComponentOwnProps {
    id: string
    index: number
    visible: boolean
}

export interface PatternComponentProps extends PatternComponentStateProps, PatternComponentActionProps, PatternComponentOwnProps, WithTranslation {

    onSelectionChange(id: string, selectionValue: Segments, bBox: SVGRect | null): void

    onRemove(id: string): void

    onSetWidth(id: string, width: number): void

    onSetHeight(id: string, height: number): void


    onLoad(id: string, image: HTMLImageElement): void

    onSave(id: string): void
}

export interface PatternComponentState {
    error?: Error
}

const inputNumberProps = {min: 0, max: null, step: 1, delay: 1000, notZero: true};

export const PatternComponent = React.memo(function PatternComponent(props: PatternComponentProps) {
    const {
        error,
        height, width,
        id, index,
        config, selection, rotation,
        meDrawer,
        demonstration,
        visible,
        t,
        autoblur, autofocus,
        onSelectionChange,
        onRemove,
        doublePattern,
        onSetWidth,
        onSetHeight,
        editConfig,
        onLoad,
        onSave,
        importParams,
        setImportParams,
        setDemonstrationEnabled,
        bindCanvas,
        bindMaskCanvas,
    } = props;

    const canvasRef = React.useRef<HTMLCanvasElement | undefined>(undefined);
    const maskCanvasRef = React.useRef<HTMLCanvasElement | undefined>(undefined);

    const syncMonitors = () => {
        const shown = visible || demonstration;
        bindCanvas(id, shown ? canvasRef.current : undefined);
        bindMaskCanvas(id, shown ? maskCanvasRef.current : undefined);
    };

    const handleCanvasRef = (canvas: HTMLCanvasElement) => {
        canvasRef.current = canvas;
        syncMonitors();
    };
    const handleMaskCanvasRef = (canvas: HTMLCanvasElement) => {
        maskCanvasRef.current = canvas;
        syncMonitors();
    };

    const prevVisibleRef = React.useRef(visible);
    const prevDemonstrationRef = React.useRef(demonstration);
    React.useEffect(() => {
        if (prevVisibleRef.current !== visible || prevDemonstrationRef.current !== demonstration) {
            syncMonitors();
            prevVisibleRef.current = visible;
            prevDemonstrationRef.current = demonstration;
        }
    });

    const handleSelectionChange = (value: Segments, bBox: SVGRect | null) =>
        onSelectionChange(id, value, bBox);

    const handleRemove = () => onRemove(id);

    const handleDouble = () => doublePattern(id);

    const handleSetWidth = (newWidth: number) => {
        if (width !== newWidth) {
            if (newWidth)
                onSetWidth(id, newWidth)
            else
                onSetWidth(id, width)
        }
    };

    const handleSetHeight = (newHeight: number) => {
        if (height !== newHeight) {
            onSetHeight(id, newHeight)
        }
    };

    const handleConfigToggle = (data?: ButtonSelectEventData) => {
        if (!data) return
        const name = data.name
        if (
            name !== 'history' && name !== 'store' && name !== 'selection' && name !== 'mask'
            && name !== 'rotation' && name !== 'repeating' && name !== 'video' && name !== 'room'
            && name !== 'blur' && name !== 'platformer'
        ) return
        editConfig(id, {
            ...config,
            [name]: !data.selected
        })
    };

    const handleLoad = (image: HTMLImageElement) => {
        onLoad(id, image)
    };
    const handleSave = () => {
        onSave(id)
    };
    const handleFitChange = (data?: ButtonSelectEventData) => {
        if (!data) return
        setImportParams(id, {
            ...importParams,
            fit: !data.selected
        });
    };

    const handleDemonstrationUnload = () => {
        setDemonstrationEnabled?.(id, false);
    };

    const handleDropFiles = async (files: FileList) => {
        const image = await readImageFile(files?.[0]);
        onLoad?.(id, image)
    };

    if (error) return 'error';

    return (
        <PatternErrorBoundary>
            <DragAndDrop onDrop={handleDropFiles}>
                <div className="pattern-canvas-scroll-content">
                <div
                    className="pattern"
                    id={'pattern' + id}
                >
                    <HiddenScroll className="pattern-left">
                    <div className="pattern-left-inner">

                        <div className="flex-col">

                            {config.repeating &&
                            <RepeatingControls patternId={id}/>}

                            {config.video &&
                            <VideoControls patternId={id}/>}

                            {config.blur &&
                            <BlurControls patternId={id}/>}

                            {config.platformer &&
                            <PlatformerControls patternId={id}/>}

                            {config.rotation &&
                            <RotationControls patternId={id}/>}

                            {config.room &&
                            <RoomControls patternId={id}/>}

                            <div className={'flex-row'}>
                                <ButtonHK
                                    path={`pattern.${id}.repeating`}
                                    name={"repeating"}
                                    hkLabel={'pattern.hotkeysDescription.config.repeating'}
                                    hkData1={id}
                                    selected={config.repeating}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.repeating')}</ButtonHK>
                                <ButtonHK
                                    path={`pattern.${id}.video`}
                                    name={"video"}
                                    hkLabel={'pattern.hotkeysDescription.config.video'}
                                    hkData1={id}
                                    selected={config.video}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.video')}</ButtonHK>
                                <ButtonHK
                                    path={`pattern.${id}.rotation`}
                                    name={"rotation"}
                                    hkLabel={'pattern.hotkeysDescription.config.rotation'}
                                    hkData1={id}
                                    selected={config.rotation}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.rotating')}</ButtonHK>
                                <ButtonHK
                                    path={`pattern.${id}.mask`}
                                    name={"mask"}
                                    hkLabel={'pattern.hotkeysDescription.config.mask'}
                                    hkData1={id}
                                    selected={config.mask}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.mask')}</ButtonHK>
                                <ButtonHK
                                    path={`pattern.${id}.blur`}
                                    name={"blur"}
                                    hkLabel={'pattern.hotkeysDescription.config.blur'}
                                    hkData1={id}
                                    selected={config.blur}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.blur')}</ButtonHK>
                                <ButtonHK
                                    path={`pattern.${id}.platformer`}
                                    name={"platformer"}
                                    hkLabel={'pattern.hotkeysDescription.config.platformer'}
                                    hkData1={id}
                                    selected={config.platformer}
                                    onClick={handleConfigToggle}
                                >
                                    {t('plugins.platformer')}</ButtonHK>
                            </div>

                        </div>
                        <div className={'flex-row'}>
                            {config.history &&
                            <HistoryControls patternId={id}/>}
                            <div className={'flex-col'}>
                                <div className={'flex-row'}>
                                    <InputNumber
                                        autoblur={autoblur}
                                        autofocus={autofocus}
                                        className={"size-input-number"}
                                        onChange={handleSetWidth}
                                        value={width}
                                        {...inputNumberProps}/>
                                    <InputNumber
                                        autoblur={autoblur}
                                        autofocus={autofocus}
                                        className={"size-input-number"}
                                        onChange={handleSetHeight}
                                        value={height}
                                        {...inputNumberProps}/>
                                </div>
                                <div className={'flex-row'}>
                                    <ButtonHK
                                        selected={importParams.fit}
                                        onClick={handleFitChange}>{t('patternControls.stretch')}</ButtonHK>
                                    <File
                                        autofocus={autofocus}
                                        autoblur={autofocus}

                                        name={id + '-fileInput'}
                                        onChange={handleLoad}>{t('patternControls.load')}</File>
                                </div>
                            </div>

                        </div>
                        <div className="flex-row">

                            <DeleteButton
                                title={`${t('utils.p')}${id} (${index + 1})`}
                                deleteText={t('utils.delete')}
                                onDoubleClick={handleRemove}
                            />
                            <ButtonHK
                                hkLabel={'pattern.hotkeysDescription.double'}
                                hkData1={id}
                                path={`pattern.${id}.double`}
                                onClick={handleDouble}>{t('patternControls.double')}</ButtonHK>
                            <ButtonHK
                                hkLabel={'pattern.hotkeysDescription.save'}
                                hkData1={id}
                                path={`pattern.${id}.save`}
                                onClick={handleSave}>{t('patternControls.save')}</ButtonHK>

                        </div>
                    </div>
                    </HiddenScroll>

                    <div className="right">
                        <SelectionControls
                            patternId={id}
                        />

                        <div className={"areas"}>
                            <Area
                                // onEnterDraw={this.handleEnterDraw}
                                // onLeaveDraw={this.handleLeaveDraw}

                                disabled={!meDrawer}

                                name={id}
                                rotation={rotation}

                                width={width}
                                height={height}

                                selectionValue={selection.value.segments}
                                selectionParams={selection.params}

                                onSelectionChange={handleSelectionChange}

                                demonstration={demonstration}
                                onDemonstrationUnload={handleDemonstrationUnload}

                                onCanvasRef={handleCanvasRef}
                            />
                            {config.mask && (
                                <Area

                                    mask

                                    name={id}
                                    rotation={rotation}

                                    width={width}
                                    height={height}

                                    selectionValue={selection.value.segments}
                                    selectionParams={selection.params}

                                    onSelectionChange={handleSelectionChange}

                                    onCanvasRef={handleMaskCanvasRef}
                                >
                                    <MaskControls
                                        patternId={id}
                                    />
                                </Area>
                            )}
                        </div>
                    </div>

                </div>
                </div>
            </DragAndDrop>
        </PatternErrorBoundary>
    );
});


const mapStateToProps: MapStateToProps<PatternComponentStateProps, PatternComponentOwnProps, AppState> = (state, {id}) => {
    const pattern = state.patterns[id];
    return {
        error: pattern.error,
        importParams: pattern.import?.params ?? {fit: false},
        meDrawer: !pattern.room?.value?.connected || !!pattern.room?.value?.meDrawer,
        config: pattern.config,
        width: pattern.width,
        height: pattern.height,
        selection: pattern.selection ?? getSelectionState(),
        rotation: pattern.config.rotation ? pattern.rotation?.value : undefined,
        demonstration: pattern.demonstration?.value?.enabled ?? false,
        persistDrawer: pattern.room?.value?.persistMeDrawer ?? false,
        autofocus: state.hotkeys.autofocus,
        autoblur: state.hotkeys.autoblur,
    }
};

const mapDispatchToProps: MapDispatchToProps<PatternComponentActionProps, PatternComponentOwnProps> = {
    editConfig,
    setImportParams,
    doublePattern,
    createPatternFromSelection,
    cutPatternBySelection,
    setDemonstrationEnabled,
    setDrawer,
    bindCanvas,
    bindMaskCanvas,
};

export const Pattern = connect<PatternComponentStateProps, PatternComponentActionProps, PatternComponentOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation("common")(PatternComponent));
