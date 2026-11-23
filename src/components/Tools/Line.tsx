import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {ELineCapType, ELineJoinType, ELineRandomType, ELineType, LineParams} from "../../store/line/types";
import {ECompositeOperation} from "../../store/compositeOperations";
import {isEnum} from "./isEnum";
import {setLineParams, setLineType} from "../../store/line/actions";
import {createSelector} from "reselect";
import {SelectButtons} from "../_shared/buttons/complex/SelectButtons";
import {ButtonNumberCF} from "../_shared/buttons/hotkeyed/ButtonNumberCF";
import {SelectDrop} from "../_shared/buttons/complex/SelectDrop";
import {withTranslation, WithTranslation} from "react-i18next";
import '../../styles/lineTool.scss';
import {capsSelectItems, joinsSelectItems, randomSelectItems, stampSelectItems} from "../../store/line/helpers";
import {PatternsSelect} from "../PatternsSelect";
import {arrayToSelectItems} from "../../utils/utils";
import {CycledToggleHK} from "../_shared/buttons/hotkeyed/CycledToggleHK";
import {ButtonHK} from "../_shared/buttons/hotkeyed/ButtonHK";
import {ButtonEventData} from "../_shared/buttons/simple/Button";
import {ButtonNumberEventData} from "../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../_shared/buttons/complex/SelectButtons";
import {CycledToggleEventData} from "../_shared/buttons/simple/CycledToggle";
import {ParamConfig} from "../_shared/Params.types";

export interface LineStateProps {
    paramsConfigMap: {
        [key: string]: ParamConfig
    }
    paramsConfig: ParamConfig[]
    paramsValue: LineParams
}

export interface LineActionProps {
    setLineParams(params: LineParams): void
    setLineType(type: ELineType): void
}

export interface LineOwnProps {

}

export interface LineProps extends LineStateProps, LineActionProps, LineOwnProps, WithTranslation {

}


const sizeRange: [number, number] = [0, 500];
const opacityRange: [number, number] = [0, 1];

const patternSizeValueText = (value: any) => (value * 100).toFixed(0) + '%';
const patternSizeRange: [number, number] = [0, 5];

const typeSelectItems = arrayToSelectItems(Object.values(ELineType))
    .filter(({value}) => [ELineType.Solid, ELineType.SolidPattern, ELineType.TrailingPattern].includes(value));

class LineComponent extends React.PureComponent<LineProps> {

    handleTypeChange = (data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, ELineType)) return
        this.props.setLineType(data.value);
    };
    handleParamChange = (data?: ButtonNumberEventData | SelectButtonsEventData | CycledToggleEventData) => {
        if (!data) return
        const {setLineParams, paramsValue} = this.props;
        const {name, value} = data;
        if ((name === 'size' || name === 'patternSize' || name === 'opacity') && typeof value === 'number') {
            setLineParams({...paramsValue, [name]: value})
            return
        }
        if (name === 'compositeOperation' && isEnum(value, ECompositeOperation)) {
            setLineParams({...paramsValue, compositeOperation: value})
            return
        }
        if (name === 'random' && isEnum(value, ELineRandomType)) {
            setLineParams({...paramsValue, random: value})
            return
        }
        if (name === 'cap' && isEnum(value, ELineCapType)) {
            setLineParams({...paramsValue, cap: value})
            return
        }
        if (name === 'join' && isEnum(value, ELineJoinType)) {
            setLineParams({...paramsValue, join: value})
        }
    };
    handleToggledParamChange = (data?: ButtonEventData) => {
        if (!data) return
        const {setLineParams, paramsValue} = this.props;
        const next = !data.value
        if (data.name === 'patternMouseCentered') {
            setLineParams({...paramsValue, patternMouseCentered: next})
        } else if (data.name === 'patternDirection') {
            setLineParams({...paramsValue, patternDirection: next})
        }
    };

    handleStampChange = (data?: CycledToggleEventData) => {
        if (!data) return
        const {setLineParams, paramsValue} = this.props;
        setLineParams({
            ...paramsValue,
            stamp: data.value === 'stamp'
        })
    };

    handlePatternChange = (pattern: string | string[] | null, added?: string | null) => {
        const patternId = typeof pattern === 'string' ? pattern : added
        if (typeof patternId !== 'string') return
        const {setLineParams, paramsValue} = this.props;
        setLineParams({
            ...paramsValue,
            patternId
        })
    };

    compositeOperationText = (item: any) => {
        const {value} = item;
        return this.props.t('line.compositeOperations.' + value);
    };
    lineTypeText = (item: any) => {
        const {text} = item;
        return this.props.t(`lineTypes.${text.toLowerCase()}`);
    };
    capText = (item: any) => {
        const {value} = item;
        return this.props.t('line.cap.' + value);
    };
    joinText = (item: any) => {
        const {value} = item;
        return this.props.t('line.join.' + value);
    };
    randomTypeText = (item: any) => {
        const {value} = item;
        return this.props.t('line.randomType.' + value);
    };
    stampText = (item: any) => {
        const {value} = item;
        return this.props.t('line.stamp.' + value);
    };


    render() {
        const {paramsConfigMap, paramsValue, t} = this.props;
        return (
            <div className='line-tool'>
                <SelectButtons
                    hkLabel={'line.type'}
                    br={3}
                    value={paramsValue.type}
                    name={"type"}
                    getText={this.lineTypeText}
                    items={typeSelectItems}
                    onChange={this.handleTypeChange}/>

                <div className='line-params'>


                    {(paramsValue.type === ELineType.Solid
                        || paramsValue.type === ELineType.SolidPattern) && (
                        <ButtonNumberCF
                            pres={0}
                            valueD={1}
                            path={"line.params.size"}
                            hkLabel={'line.hotkeysDescription.size'}
                            value={paramsValue.size}
                            name={"size"}
                            onChange={this.handleParamChange}
                            range={sizeRange}/>
                    )}
                    {(paramsValue.type === ELineType.TrailingPattern) && (

                        <ButtonNumberCF
                            pres={2}
                            valueD={100}
                            precisionGain={10}
                            path={"line.params.patternSize"}
                            hkLabel={'line.hotkeysDescription.patternSize'}
                            value={paramsValue.patternSize}
                            name={"patternSize"}
                            onChange={this.handleParamChange}
                            getText={patternSizeValueText}
                            range={patternSizeRange}/>
                    )}

                    <ButtonNumberCF
                        pres={2}
                        valueD={100}
                        precisionGain={5}
                        range={opacityRange}
                        path={"line.params.opacity"}
                        hkLabel={'line.hotkeysDescription.opacity'}
                        value={paramsValue.opacity}
                        name={"opacity"}
                        onChange={this.handleParamChange}/>
                    <SelectDrop
                        name={"compositeOperation"}
                        getText={this.compositeOperationText}
                        hkLabel={'line.hotkeysDescription.compositeOperations'}
                        value={paramsValue.compositeOperation}
                        items={paramsConfigMap["compositeOperation"].props.items}
                        onChange={this.handleParamChange}/>

                    {(paramsValue.type === ELineType.Pattern
                        || paramsValue.type === ELineType.SolidPattern) && (

                        <ButtonNumberCF
                            pres={2}
                            valueD={100}
                            precisionGain={10}
                            path={"line.params.patternSize"}
                            hkLabel={'line.hotkeysDescription.patternSize'}
                            value={paramsValue.patternSize}
                            name={"patternSize"}
                            onChange={this.handleParamChange}
                            getText={patternSizeValueText}
                            range={patternSizeRange}/>
                    )}

                    {paramsValue.type === ELineType.Solid && (
                        <CycledToggleHK
                            path={`line.randomType`}
                            name={"random"}
                            getText={this.randomTypeText}
                            value={paramsValue.random}
                            hkLabel={'line.hotkeysDescription.randomType'}
                            items={randomSelectItems}
                            onChange={this.handleParamChange}/>

                    )}

                    {(paramsValue.type === ELineType.SolidPattern
                        || paramsValue.type === ELineType.Solid) && (<>
                        <CycledToggleHK
                            path={`line.stamp`}
                            name={"stamp"}
                            getText={this.stampText}
                            value={paramsValue.stamp ? 'stamp' : 'preview'}
                            hkLabel={'line.hotkeysDescription.stamp'}
                            items={stampSelectItems}
                            onChange={this.handleStampChange}/>
                        <SelectDrop
                            name={"cap"}
                            getText={this.capText}
                            value={paramsValue.cap}
                            hkLabel={'line.hotkeysDescription.cap'}
                            items={capsSelectItems}
                            onChange={this.handleParamChange}/>
                        <SelectDrop
                            name={"join"}
                            getText={this.joinText}
                            value={paramsValue.join}
                            hkLabel={'line.hotkeysDescription.join'}
                            items={joinsSelectItems}
                            onChange={this.handleParamChange}/>
                    </>)}

                    {(paramsValue.type === ELineType.SolidPattern) && (<>
                        <ButtonHK
                            path={`line.patternMouseCentered`}
                            name={'patternMouseCentered'}
                            hkLabel={'line.hotkeysDescription.center'}
                            selected={paramsValue.patternMouseCentered}
                            value={paramsValue.patternMouseCentered}
                            onClick={this.handleToggledParamChange}
                        >{t('line.center')}</ButtonHK>
                    </>)}

                    {(paramsValue.type === ELineType.TrailingPattern) && (<>
                        <ButtonHK
                            path={`line.patternDirection`}
                            name={'patternDirection'}
                            hkLabel={'line.hotkeysDescription.direction'}
                            selected={paramsValue.patternDirection}
                            value={paramsValue.patternDirection}
                            onClick={this.handleToggledParamChange}
                        >{t('line.direction')}</ButtonHK>
                    </>)}

                </div>
                {(paramsValue.type === ELineType.Pattern
                    || paramsValue.type === ELineType.SolidPattern
                    || paramsValue.type === ELineType.TrailingPattern) && (
                    <PatternsSelect
                        name={'linePattern'}
                        hkLabel={'line.pattern'}
                        value={paramsValue.patternId}
                        onChange={this.handlePatternChange}
                    />
                )}
            </div>
        );
    }
}

const paramsConfigMapSelector = createSelector(
    [(state: AppState) => state.line.paramsConfig],
    (paramsConfig) => paramsConfig.reduce((res: {[key: string]: ParamConfig}, paramConfig) => {
        res[paramConfig.name] = paramConfig;
        return res;
    }, {}));

const mapStateToProps: MapStateToProps<LineStateProps, LineOwnProps, AppState> = state => ({
    paramsConfig: state.line.paramsConfig,
    paramsConfigMap: paramsConfigMapSelector(state),
    paramsValue: state.line.params,
});

const mapDispatchToProps: MapDispatchToProps<LineActionProps, LineOwnProps> = {
    setLineParams,
    setLineType
};

export const Line = connect<LineStateProps, LineActionProps, LineOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation("common")(LineComponent));
