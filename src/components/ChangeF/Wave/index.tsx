import * as React from "react";
import "./waveChangeFunction.scss";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {changeCFParams} from "../../../store/changeFunctions/actions";
import {AppState} from "../../../store";
import {
    AnyWaveParams,
    isDrawParams,
    isNoiseParams,
    isSawParams,
    isSinParams,
    isWaveParams,
    waveInitialParams,
    WaveParams,
    WaveType,
} from "../../../store/changeFunctions/functions/wave";
import {SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";
import {ChangeFunctionState, ECFType} from "../../../store/changeFunctions/types";
import {SinCF} from "./types/Sin";
import {SelectDrop} from "../../_shared/buttons/complex/SelectDrop";
import {arrayToSelectItems} from "../../../utils/utils";
import {SawCF} from "./types/Saw";
import {NoiseCF} from "./types/Noise";
import {withTranslation, WithTranslation} from "react-i18next";
import {Draw2dCF} from "./types/Draw";

// import {WaveHelp} from "../tutorial/tooltips/WaveHelp";

export interface WaveCFStateProps {
    params: WaveParams
    functionParams: ChangeFunctionState
}

export interface WaveCFActionProps {
    onChange(name: string, value: WaveParams): void

}

export interface WaveCFOwnProps {
    name: string
}

export interface WaveCFProps extends WaveCFStateProps, WaveCFActionProps, WaveCFOwnProps, WithTranslation {

}

export interface WaveCFState {

}

export class WaveCFComponent extends React.PureComponent<WaveCFProps, WaveCFState> {

    handleParamChange = (value: AnyWaveParams) => {
        const {onChange, params, name} = this.props;
        onChange(name, {
            ...params,
            typeParams: {
                ...params.typeParams,
                [params.type]: value,
            }
        })
    };

    handleTypeChange = (data?: SelectButtonsEventData) => {
        if (data?.value !== WaveType.Sin && data?.value !== WaveType.Saw && data?.value !== WaveType.Noise && data?.value !== WaveType.Draw) return
        const {onChange, params, name} = this.props;
        onChange(name, {
            ...params,
            type: data.value
        });
    };

    selectItems = arrayToSelectItems([WaveType.Sin, WaveType.Saw, WaveType.Noise, WaveType.Draw]);

    typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return this.props.t('cf.wave.type.' + item.value)
    };

    render() {
        const {params, name, functionParams} = this.props;

        const sinParams = params.typeParams[WaveType.Sin]
        const sawParams = params.typeParams[WaveType.Saw]
        const noiseParams = params.typeParams[WaveType.Noise]
        const drawParams = params.typeParams[WaveType.Draw]

        return (
            <div className={"wave-change-function"}>
                <SelectDrop
                    name={`cf.${name}.type`}
                    className={'type-select'}
                    getText={this.typeText}
                    hkLabel={'cf.hotkeysDescription.wave.type'}
                    hkData1={functionParams.number}
                    value={params.type}
                    onChange={this.handleTypeChange}
                    items={this.selectItems}/>
                {params.type === WaveType.Sin && isSinParams(sinParams) &&
                <SinCF
                    name={name}
                    functionParams={functionParams}
                    params={sinParams}
                    onChange={this.handleParamChange}
                />}
                {params.type === WaveType.Saw && isSawParams(sawParams) &&
                <SawCF
                    name={name}
                    functionParams={functionParams}
                    params={sawParams}
                    onChange={this.handleParamChange}
                />}
                {params.type === WaveType.Noise && isNoiseParams(noiseParams) &&
                <NoiseCF
                    name={name}
                    functionParams={functionParams}
                    params={noiseParams}
                    onChange={this.handleParamChange}
                />}
                {params.type === WaveType.Draw && isDrawParams(drawParams) &&
                <Draw2dCF
                    name={name}
                    functionParams={functionParams}
                    params={drawParams}
                    onChange={this.handleParamChange}
                />}
            </div>
        );
    }
}

const emptyWave = (name: string): ChangeFunctionState => ({
    id: name,
    number: 0,
    type: ECFType.WAVE,
    params: waveInitialParams,
})

const mapStateToProps: MapStateToProps<WaveCFStateProps, WaveCFOwnProps, AppState> = (state, {name}) => {
    const cf = state.changeFunctions.functions[name]
    if (!cf || !isWaveParams(cf.params)) {
        return {params: waveInitialParams, functionParams: cf ?? emptyWave(name)}
    }
    return {params: cf.params, functionParams: cf}
};

const mapDispatchToProps: MapDispatchToProps<WaveCFActionProps, WaveCFOwnProps> = {
    onChange: changeCFParams
};

export const WaveCF =
    connect<WaveCFStateProps, WaveCFActionProps, WaveCFOwnProps, AppState>(
        mapStateToProps,
        mapDispatchToProps
    )(withTranslation('common')(WaveCFComponent));
