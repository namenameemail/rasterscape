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

const selectItems = arrayToSelectItems([WaveType.Sin, WaveType.Saw, WaveType.Noise, WaveType.Draw]);

export const WaveCFComponent: React.FunctionComponent<WaveCFProps> = React.memo((props) => {
    const {onChange, params, name, functionParams, t} = props;

    const handleParamChange = (value: AnyWaveParams) => {
        onChange(name, {
            ...params,
            typeParams: {
                ...params.typeParams,
                [params.type]: value,
            }
        })
    };

    const handleTypeChange = (data?: SelectButtonsEventData) => {
        if (data?.value !== WaveType.Sin && data?.value !== WaveType.Saw && data?.value !== WaveType.Noise && data?.value !== WaveType.Draw) return
        onChange(name, {
            ...params,
            type: data.value
        });
    };

    const typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return t('cf.wave.type.' + item.value)
    };

    const sinParams = params.typeParams[WaveType.Sin]
    const sawParams = params.typeParams[WaveType.Saw]
    const noiseParams = params.typeParams[WaveType.Noise]
    const drawParams = params.typeParams[WaveType.Draw]

    return (
        <div className={"wave-change-function"}>
            <SelectDrop
                name={`cf.${name}.type`}
                className={'type-select'}
                getText={typeText}
                hkLabel={'cf.hotkeysDescription.wave.type'}
                hkData1={functionParams.number}
                value={params.type}
                onChange={handleTypeChange}
                items={selectItems}/>
            {params.type === WaveType.Sin && isSinParams(sinParams) &&
            <SinCF
                name={name}
                functionParams={functionParams}
                params={sinParams}
                onChange={handleParamChange}
            />}
            {params.type === WaveType.Saw && isSawParams(sawParams) &&
            <SawCF
                name={name}
                functionParams={functionParams}
                params={sawParams}
                onChange={handleParamChange}
            />}
            {params.type === WaveType.Noise && isNoiseParams(noiseParams) &&
            <NoiseCF
                name={name}
                functionParams={functionParams}
                params={noiseParams}
                onChange={handleParamChange}
            />}
            {params.type === WaveType.Draw && isDrawParams(drawParams) &&
            <Draw2dCF
                name={name}
                functionParams={functionParams}
                params={drawParams}
                onChange={handleParamChange}
            />}
        </div>
    );
});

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
