import * as React from "react";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import "./depthChangeFunction.scss";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState, useDispatch} from "../../../store";
import {addDepthCfPattern, changeCFParams, removeDepthCfPattern} from "../../../store/changeFunctions/actions";
import {PatternsSelect} from "../../PatternsSelect";
import {CycledToggleHK} from "../../_shared/buttons/hotkeyed/CycledToggleHK";
import {CycledToggleEventData} from "../../_shared/buttons/simple/CycledToggle";
import {withTranslation, WithTranslation} from "react-i18next";
import {ChangeFunctionState, ECFType} from "../../../store/changeFunctions/types";
import {ButtonHK} from "../../_shared/buttons/hotkeyed/ButtonHK";
import {bindChannelPreview, unbindPreview} from "../../../store/patterns/pattern/actions";
import {useEffect} from "react";
import {CfDepthParams, depthInitialParams, isDepthParams} from "../../../store/changeFunctions/functions/depth";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";

export interface DepthCFStateProps {
    tutorial: boolean
    params: CfDepthParams
    functionParams: ChangeFunctionState
    // patternsImageData: {
    //     [patternId: string]: ImageData
    // }
    patternsCount: number
}

export interface DepthCFActionProps {
    changeCFParams(name: string, params: CfDepthParams): void

    addDepthCfPattern(name: string, patternId: string): void
    removeDepthCfPattern(name: string, index: number): void
}

export interface DepthCFOwnProps {
    name: string

}

export interface DepthCFProps extends DepthCFStateProps, DepthCFActionProps, DepthCFOwnProps, WithTranslation {

}

export interface DepthCFState {

}

const seRange: [number, number] = [0, 1];

const componentsSelectItems = [
    {text: 'red', value: 0},
    {text: 'green', value: 1},
    {text: 'blue', value: 2},
    {text: 'alpha', value: 3},
];

export class DepthCFComponent extends React.PureComponent<DepthCFProps, DepthCFState> {

    patternButtonRef = React.createRef<HTMLButtonElement>();

    handleParamChange = (index: number, name: string, value: unknown) => {
        const params = this.props.params
        const current = params.items[index]
        if (!current) return
        if ((name !== 'zd' && name !== 'zed' && name !== 'component') || typeof value !== 'number') return
        const items = params.items.slice()
        items[index] = {
            ...current,
            [name]: value
        };
        this.props.changeCFParams(this.props.name, {...params, items})
    };

    handleDeleteItem = (index: number) => {
        this.props.removeDepthCfPattern(this.props.name, index);
    };

    handleSelectPattern = (_value: string | string[] | null, added: string | null, removed: string | null) => {
        const patternId = added || removed
        if (!patternId) return
        this.props.addDepthCfPattern(this.props.name, patternId)
    };

    render() {
        const {params, t, functionParams} = this.props;

        const {items} = params;

        return (
            <div className={"depth-change-function"}>
                <div className={'depth-select-pattern'}>
                    <ButtonHK
                        ref={this.patternButtonRef}
                        className={'depth-select-pattern-button'}
                    >
                        {t('utils.pattern')}
                    </ButtonHK>
                    <PatternsSelect
                        HK={false}
                        blurOnClick
                        value={items.map(({patternId}) => patternId)}
                        onChange={this.handleSelectPattern}
                    />
                </div>

                {params.items.map((_item, index) => (
                    <DepthCFPatternItem
                        key={index}
                        index={index}
                        functionParams={functionParams}
                        onDelete={this.handleDeleteItem}
                        onParamChange={this.handleParamChange}
                    />)
                )}
            </div>
        );
    }
}

export interface DepthCFPatternItemProps extends WithTranslation {
    index: number
    onDelete: (index: number) => void
    onParamChange: (index: number, name: string, value: unknown) => void
    functionParams: ChangeFunctionState
}

export const DepthCFPatternItem = withTranslation("common")((props: DepthCFPatternItemProps) => {
    const {t, onDelete, index, onParamChange, functionParams} = props;
    if (!isDepthParams(functionParams.params)) return null
    const item = functionParams.params.items[index];
    if (!item) return null
    const name = functionParams.id;

    const previewId = name + '-' + item.patternId + '-' + item.id;

    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

    const dispatch = useDispatch();

    const handleDelete = React.useCallback(() => {
        onDelete(index);
    }, [index, onDelete, previewId, item.patternId]);

    const handleParamChange = React.useCallback((data?: ButtonNumberEventData | CycledToggleEventData) => {
        if (!data?.name) return
        onParamChange(index, data.name, data.value);
    }, [index, onParamChange]);

    const channelsGetText = React.useCallback((item?: {text?: unknown}) => {
        if (typeof item?.text !== 'string') return ''
        return t('cf.types.rgba.channel.' + item.text);
    }, [t]);

    const handleCanvasRef = React.useCallback((canvas: HTMLCanvasElement) => {
        canvasRef.current = canvas;
        if (canvas && item.patternId && previewId) {
            dispatch(bindChannelPreview(item.patternId, previewId, canvas));
        }
    }, [item.patternId, previewId]);

    useEffect(() => () => {
        dispatch(unbindPreview(item.patternId, previewId));
    }, [previewId, item.patternId])

    return (
        <div className={'depth-item'}>
            <div className={'depth-item-canvas'}>
                <canvas
                    width={68}
                    height={58}
                    ref={handleCanvasRef}
                />
                <ButtonHK onClick={handleDelete}>{t('utils.delete')}</ButtonHK>
            </div>
            <div className={'depth-item-controls'}>
                {/*{previewId}<br/>*/}
                {/*{item.patternId}*/}
                <CycledToggleHK
                    path={`changeFunctions.functions.${name}.params.items.${index}.component`}
                    hkLabel={'cf.hotkeysDescription.rgba.component'}
                    hkData1={functionParams.number}
                    name={'component'}
                    value={item.component}
                    items={componentsSelectItems}
                    getText={channelsGetText}
                    onChange={handleParamChange}
                />
                <ButtonNumberCF
                    pres={2}
                    path={`changeFunctions.functions.${name}.params.items.${index}.zd`}
                    hkLabel={'cf.hotkeysDescription.rgba.zd'}
                    hkData1={functionParams.number}
                    value={item.zd}
                    name={"zd"}
                    range={seRange}
                    valueD={100}
                    onChange={handleParamChange}
                />
                <ButtonNumberCF
                    path={`changeFunctions.functions.${name}.params.items.${index}.zed`}
                    hkLabel={'cf.hotkeysDescription.rgba.zed'}
                    hkData1={functionParams.number}
                    value={item.zed}
                    name={"zed"}
                    range={seRange}
                    pres={2}
                    valueD={100}
                    onChange={handleParamChange}
                />
            </div>
        </div>
    );
});

const emptyDepth = (name: string): ChangeFunctionState => ({
    id: name,
    number: 0,
    type: ECFType.DEPTH,
    params: depthInitialParams,
})

const mapStateToProps: MapStateToProps<DepthCFStateProps, DepthCFOwnProps, AppState> = (state, {name}) => {
    const cf = state.changeFunctions.functions[name]
    return {
    tutorial: state.tutorial.on,
    functionParams: cf ?? emptyDepth(name),
    params: cf && isDepthParams(cf.params) ? cf.params : depthInitialParams,
    // patternsImageData: state.changeFunctions.functions[name].params.items.reduce((res, {patternId}) => {
    //     res[patternId] = state.patterns[patternId]?.current.imageData;
    //     return res;
    // }, {}),
    patternsCount: Object.keys(state.patterns).length,
    }
};

const mapDispatchToProps: MapDispatchToProps<DepthCFActionProps, DepthCFOwnProps> = {
    changeCFParams,
    addDepthCfPattern,
    removeDepthCfPattern,
};

export const DepthCF = connect<DepthCFStateProps, DepthCFActionProps, DepthCFOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(DepthCFComponent));
