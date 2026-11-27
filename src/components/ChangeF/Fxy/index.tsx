import * as React from "react";
import "../../../styles/fxyChangeFunction.scss";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {changeCFParams} from "../../../store/changeFunctions/actions";
import {AppState} from "../../../store";
import {
    AnyFxyParams,
    fxyInitialParams,
    FxyParams,
    FxyType,
    isFxyArrayParams,
    isFxyParams,
    isParabParams,
    isSis2Params,
    isSqParams,
} from "../../../store/changeFunctions/functions/fxy";
import {SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";
import {ChangeFunctionState, ECFType} from "../../../store/changeFunctions/types";
import {ParabCF} from "./Parab";
import {SelectDrop} from "../../_shared/buttons/complex/SelectDrop";
import {arrayToSelectItems} from "../../../utils/utils";
import {Sis2CF} from "./Sis2";
import {SqCF} from "./Sq";
import {withTranslation, WithTranslation} from "react-i18next";
import {FxyArrayCF} from "./Array";

export interface FxyCFStateProps {

    tutorial: boolean
    functionParams: ChangeFunctionState
    params: FxyParams
}

export interface FxyCFActionProps {
    onChange(name: string, value: FxyParams): void

}

export interface FxyCFOwnProps {
    name: string
}

export interface FxyCFProps extends FxyCFStateProps, FxyCFActionProps, FxyCFOwnProps, WithTranslation {

}

export interface FxyCFState {

}

const selectItems = arrayToSelectItems(Object.values(FxyType));

export const FxyCFComponent: React.FunctionComponent<FxyCFProps> = React.memo((props) => {
    const {onChange, params, name, functionParams, t} = props;

    const handleParamChange = (value: AnyFxyParams) => {
        onChange(name, {
            ...params,
            typeParams: {
                ...params.typeParams,
                [params.type]: value,
            }
        })
    };

    const handleTypeChange = (data?: SelectButtonsEventData) => {
        if (data?.value !== FxyType.Parab && data?.value !== FxyType.Sis2 && data?.value !== FxyType.Sq && data?.value !== FxyType.Array) return
        onChange(name, {
            ...params,
            type: data.value
        });
    };

    const typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return t('cf.xy.type.' + item.value)
    };

    const parabParams = params.typeParams[FxyType.Parab]
    const sis2Params = params.typeParams[FxyType.Sis2]
    const sqParams = params.typeParams[FxyType.Sq]
    const arrayParams = params.typeParams[FxyType.Array]

    return (
        <div className={"fxy-change-function"}>
            <SelectDrop
                className={'select-type'}
                value={params.type}
                getText={typeText}
                hkLabel={'cf.hotkeysDescription.xy.type'}
                hkData2={functionParams.number}
                onChange={handleTypeChange}
                items={selectItems}
                />
            {params.type === FxyType.Parab && isParabParams(parabParams) &&
            <ParabCF
                name={name}
                functionParams={functionParams}
                params={parabParams}
                onChange={handleParamChange}
            />}
            {params.type === FxyType.Sis2 && isSis2Params(sis2Params) &&
            <Sis2CF
                name={name}
                functionParams={functionParams}
                params={sis2Params}
                onChange={handleParamChange}
            />}
            {params.type === FxyType.Sq && isSqParams(sqParams) &&
            <SqCF
                name={name}
                functionParams={functionParams}
                params={sqParams}
                onChange={handleParamChange}
            />}
            {params.type === FxyType.Array && isFxyArrayParams(arrayParams) &&
            <FxyArrayCF
                name={name}
                functionParams={functionParams}
                params={arrayParams}
                onChange={handleParamChange}
            />}
        </div>
    );
});

const emptyFxy = (name: string): ChangeFunctionState => ({
    id: name,
    number: 0,
    type: ECFType.FXY,
    params: fxyInitialParams,
})

const mapStateToProps: MapStateToProps<FxyCFStateProps, FxyCFOwnProps, AppState> = (state, {name}) => {
    const cf = state.changeFunctions.functions[name]
    if (!cf || !isFxyParams(cf.params)) {
        return {params: fxyInitialParams, tutorial: state.tutorial.on, functionParams: cf ?? emptyFxy(name)}
    }
    return {params: cf.params, tutorial: state.tutorial.on, functionParams: cf}
};

const mapDispatchToProps: MapDispatchToProps<FxyCFActionProps, FxyCFOwnProps> = {
    onChange: changeCFParams
};

export const FxyCF = connect<FxyCFStateProps, FxyCFActionProps, FxyCFOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(FxyCFComponent));
