import * as React from "react";
import "../../../styles/fxyChangeFunction.scss";
import {HelpTooltip} from "../../tutorial/HelpTooltip";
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

// import {FxyHelp} from "../tutorial/tooltips/FxyHelp";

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

export class FxyCFComponent extends React.PureComponent<FxyCFProps, FxyCFState> {

    handleParamChange = (value: AnyFxyParams) => {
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
        if (data?.value !== FxyType.Parab && data?.value !== FxyType.Sis2 && data?.value !== FxyType.Sq && data?.value !== FxyType.Array) return
        const {onChange, params, name} = this.props;
        onChange(name, {
            ...params,
            type: data.value
        });
    };

    buttonWrapper = (message: string) => {
        const {tutorial} = this.props;
        return tutorial ? ({button}: {button?: React.ReactNode}) => (
            <HelpTooltip
                // componentProps={{name}}
                // getY={() => 27}
                // offsetX={25}
                message={message}
            >{button}</HelpTooltip>) : null
    };

    selectItems = arrayToSelectItems(Object.values(FxyType));

    typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return this.props.t('cf.xy.type.' + item.value)
    };

    render() {
        const {params, name, functionParams} = this.props;
        const parabParams = params.typeParams[FxyType.Parab]
        const sis2Params = params.typeParams[FxyType.Sis2]
        const sqParams = params.typeParams[FxyType.Sq]
        const arrayParams = params.typeParams[FxyType.Array]

        return (
            // <HelpTooltip component={FxyHelp} getY={() => 27} offsetX={40}>
            <div className={"fxy-change-function"}>
                <SelectDrop
                    className={'select-type'}
                    value={params.type}
                    getText={this.typeText}
                    hkLabel={'cf.hotkeysDescription.xy.type'}
                    hkData2={functionParams.number}
                    onChange={this.handleTypeChange}
                    items={this.selectItems}
                    />
                {params.type === FxyType.Parab && isParabParams(parabParams) &&
                <ParabCF
                    name={name}
                    functionParams={functionParams}
                    params={parabParams}
                    onChange={this.handleParamChange}
                />}
                {params.type === FxyType.Sis2 && isSis2Params(sis2Params) &&
                <Sis2CF
                    name={name}
                    functionParams={functionParams}
                    params={sis2Params}
                    onChange={this.handleParamChange}
                />}
                {params.type === FxyType.Sq && isSqParams(sqParams) &&
                <SqCF
                    name={name}
                    functionParams={functionParams}
                    params={sqParams}
                    onChange={this.handleParamChange}
                />}
                {params.type === FxyType.Array && isFxyArrayParams(arrayParams) &&
                <FxyArrayCF
                    name={name}
                    functionParams={functionParams}
                    params={arrayParams}
                    onChange={this.handleParamChange}
                />}
            </div>
            // </HelpTooltip>
        );
    }
}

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
